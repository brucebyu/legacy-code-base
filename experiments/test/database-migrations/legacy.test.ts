import assert from "node:assert/strict";
import { test } from "node:test";
import { insertOrder, sqlType, targetTables, type TargetTable } from "../../database-migrations/src/legacy.ts";
import { parseDump } from "../../database-migrations/src/mysql-dump.ts";

const create = (name: string, lines: string[]) => `CREATE TABLE \`${name}\` (\n${lines.join(",\n")}\n) ENGINE=InnoDB;`;

// A small dump shaped like the real one.
const DUMP = parseDump(
  [
    create("countries", ["  `id` int(11) NOT NULL AUTO_INCREMENT", "  `name` varchar(100) NOT NULL", "  `iso3` char(3) DEFAULT NULL",
      "  `iso2` char(2) DEFAULT NULL", "  `phonecode` varchar(255) DEFAULT NULL", "  `region` varchar(255) DEFAULT NULL",
      "  `subregion` varchar(255) DEFAULT NULL", "  `timezones` text", "  `translations` text", "  `emoji` varchar(191) DEFAULT NULL", "  `emojiU` varchar(191) DEFAULT NULL",
      "  `SORT_ORDER` smallint(6) NOT NULL", "  PRIMARY KEY (`id`)"]),
    create("COMPANY", ["  `ID` bigint(20) NOT NULL AUTO_INCREMENT", "  `COMPANY_NAME` varchar(255) NOT NULL",
      "  `IF_VEGAN_COMPANY` bit(1) NOT NULL", "  `CREATED_DATE` datetime DEFAULT NULL", "  `LOCATION_COUNTRY_ID` int(11) DEFAULT NULL",
      "  `BOUGHT_BY_COMPANY_ID` bigint(20) DEFAULT NULL", "  PRIMARY KEY (`ID`)", "  UNIQUE KEY `IDX_COMPANY_UNQ1` (`COMPANY_NAME`)",
      "  KEY `IDX_COMPANY_COUNTRY` (`LOCATION_COUNTRY_ID`)", "  KEY `IDX_NAME` (`COMPANY_NAME`)",
      "  CONSTRAINT `FK_COUNTRY` FOREIGN KEY (`LOCATION_COUNTRY_ID`) REFERENCES `countries` (`id`)",
      "  CONSTRAINT `FK_BOUGHT` FOREIGN KEY (`BOUGHT_BY_COMPANY_ID`) REFERENCES `COMPANY` (`ID`)"]),
    create("BRAND", ["  `ID` bigint(20) NOT NULL AUTO_INCREMENT", "  `BELONGED_COMPANY_ID` bigint(20) DEFAULT NULL",
      "  `CREATED_BY` varchar(255) DEFAULT NULL", "  PRIMARY KEY (`ID`)",
      "  CONSTRAINT `FK_B` FOREIGN KEY (`BELONGED_COMPANY_ID`) REFERENCES `COMPANY` (`ID`) ON DELETE CASCADE",
      "  CONSTRAINT `FK_USER` FOREIGN KEY (`CREATED_BY`) REFERENCES `USER_` (`USERNAME`)"]),
    create("USER_", ["  `ID` char(36) NOT NULL", "  `USERNAME` varchar(255) NOT NULL", "  PRIMARY KEY (`ID`)"]),
    create("STORE", ["  `ID` int(11) NOT NULL AUTO_INCREMENT", "  `PROD_TYPE_USE` int(11) DEFAULT '10'", "  PRIMARY KEY (`ID`)"]),
  ].join("\n"),
);
const tables = targetTables(DUMP);
const table = (name: string) => tables.find((t) => t.name === name)!;

test("sqlType maps MySQL types onto SQLite's three", () => {
  for (const t of ["int(11)", "bigint(20)", "smallint(6)", "tinyint(1)", "bit(1)"]) assert.equal(sqlType(t), "INTEGER", t);
  for (const t of ["decimal(10,8)", "double"]) assert.equal(sqlType(t), "REAL", t);
  for (const t of ["varchar(255)", "char(2)", "text", "datetime", "timestamp"]) assert.equal(sqlType(t), "TEXT", t);
});

test("Jmix's own tables are not moved; foreign keys to them are dropped", () => {
  assert.equal(tables.some((t) => t.name === "user_"), false);
  assert.deepEqual(table("brand").foreignKeys.map((f) => f.refTable), ["company"]);
});

test("names are lowercased", () => {
  assert.deepEqual(table("company").columns.map((c) => c.name).slice(0, 3), ["id", "company_name", "if_vegan_company"]);
});

test("the place tables keep only their chosen columns, in their order", () => {
  assert.deepEqual(table("countries").columns.map((c) => [c.name, c.convert]), [
    ["id", "copy"], ["name", "copy"], ["iso2", "copy"], ["iso3", "copy"], ["phonecode", "copy"], ["region", "copy"], ["subregion", "copy"],
    ["emoji", "emoji"], ["translations", "translations"], ["sort_order", "copy"],
  ]);
});

test("a place column missing from the dump is an error; only translations may be new", () => {
  const states = parseDump(create("states", ["  `id` int(11) NOT NULL AUTO_INCREMENT", "  `name` varchar(255) NOT NULL", "  PRIMARY KEY (`id`)"]));
  assert.throws(() => targetTables(states), /states: the dump has no country_id column/);
});

test("vegan_end_year is added to company and store (changelog 2026/01/13)", () => {
  const col = table("company").columns.find((c) => c.name === "vegan_end_year");
  assert.deepEqual(col && [col.type, col.default, col.convert], ["TEXT", "", "none"]);
});

test("bits and datetimes are marked for conversion; defaults keep their type", () => {
  const company = table("company");
  assert.equal(company.columns.find((c) => c.name === "if_vegan_company")!.convert, "bit");
  assert.equal(company.columns.find((c) => c.name === "created_date")!.convert, "datetime");
  assert.equal(table("store").columns.find((c) => c.name === "prod_type_use")!.default, 10);
});

test("unique text columns compare without letter case, as in MySQL", () => {
  assert.equal(table("company").columns.find((c) => c.name === "company_name")!.nocase, true);
});

test("an index that a unique key already covers is dropped; others are kept with table-qualified names", () => {
  assert.deepEqual(table("company").indexes, [{ name: "company__idx_company_country", columns: ["location_country_id"] }]);
});

test("delete rules carry over", () => {
  assert.equal(table("brand").foreignKeys[0]!.onDelete, "CASCADE");
});

test("insertOrder puts every table after the tables it points at, self-references aside", () => {
  const order = insertOrder(tables).map((t) => t.name);
  assert.ok(order.indexOf("countries") < order.indexOf("company"));
  assert.ok(order.indexOf("company") < order.indexOf("brand"));
});

test("insertOrder refuses foreign keys that go round in a circle", () => {
  const a: TargetTable = { name: "a", source: "A", columns: [], primaryKey: [], uniques: [], indexes: [], foreignKeys: [{ columns: ["b"], refTable: "b", refColumns: ["id"] }] };
  const b: TargetTable = { ...a, name: "b", source: "B", foreignKeys: [{ columns: ["a"], refTable: "a", refColumns: ["id"] }] };
  assert.throws(() => insertOrder([a, b]), /circle/);
});
