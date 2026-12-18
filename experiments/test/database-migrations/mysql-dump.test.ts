import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCreateTable, parseDump, parseValues, rowObject } from "../../database-migrations/src/mysql-dump.ts";

test("parseValues reads strings, numbers, NULL and several rows", () => {
  assert.deepEqual(parseValues("(1,'Folke',NULL,-2.5),(2,'',3e2,0)"), [
    [1, "Folke", null, -2.5],
    [2, "", 300, 0],
  ]);
});

test("parseValues undoes mysqldump's escapes", () => {
  assert.deepEqual(parseValues(String.raw`('it\'s','a\\b','line\nbreak','tab\there','two''quotes','\"q\"')`), [
    ["it's", "a\\b", "line\nbreak", "tab\there", "two'quotes", '"q"'],
  ]);
});

test("parseValues reads bit(1) values written as _binary bytes", () => {
  assert.deepEqual(parseValues(String.raw`(_binary '\0',_binary '` + "\x01" + `')`), [[0, 1]]);
});

test("parseValues keeps commas and brackets inside strings", () => {
  assert.deepEqual(parseValues("('a,b','(c)'),(3,'x),(y')"), [["a,b", "(c)"], [3, "x),(y"]]);
});

test("parseValues refuses broken input instead of guessing", () => {
  assert.throws(() => parseValues("(1,'open"), /unterminated string/);
  assert.throws(() => parseValues("(1,2"), /expected , or \)/);
  assert.throws(() => parseValues("(1,oops)"), /unknown value/);
});

test("parseCreateTable reads columns, keys and foreign keys", () => {
  const t = parseCreateTable(
    "BRAND",
    [
      "  `ID` bigint(20) NOT NULL AUTO_INCREMENT,",
      "  `BRAND_NAME` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,",
      "  `BELONGED_COMPANY_ID` bigint(20) DEFAULT NULL,",
      "  `PAGE_URL` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',",
      "  `PROD_TYPE_USE` int(11) DEFAULT '10',",
      "  `IF_VEGAN` bit(1) NOT NULL,",
      "  PRIMARY KEY (`ID`),",
      "  UNIQUE KEY `IDX_BRAND_UNQ` (`BRAND_NAME`,`BELONGED_COMPANY_ID`),",
      "  KEY `IDX_BRAND_COMPANY` (`BELONGED_COMPANY_ID`),",
      "  CONSTRAINT `FK_BRAND_ON_COMPANY` FOREIGN KEY (`BELONGED_COMPANY_ID`) REFERENCES `COMPANY` (`ID`) ON DELETE CASCADE",
    ].join("\n"),
  );
  assert.deepEqual(t.columns.map((c) => [c.name, c.type, c.notNull, c.default, c.autoIncrement]), [
    ["ID", "bigint(20)", true, undefined, true],
    ["BRAND_NAME", "varchar(255)", true, undefined, false],
    ["BELONGED_COMPANY_ID", "bigint(20)", false, null, false],
    ["PAGE_URL", "varchar(255)", false, "", false],
    ["PROD_TYPE_USE", "int(11)", false, "10", false],
    ["IF_VEGAN", "bit(1)", true, undefined, false],
  ]);
  assert.deepEqual(t.primaryKey, ["ID"]);
  assert.deepEqual(t.uniques, [{ name: "IDX_BRAND_UNQ", columns: ["BRAND_NAME", "BELONGED_COMPANY_ID"] }]);
  assert.deepEqual(t.indexes, [{ name: "IDX_BRAND_COMPANY", columns: ["BELONGED_COMPANY_ID"] }]);
  assert.deepEqual(t.foreignKeys, [
    { name: "FK_BRAND_ON_COMPANY", columns: ["BELONGED_COMPANY_ID"], refTable: "COMPANY", refColumns: ["ID"], onDelete: "CASCADE" },
  ]);
});

test("parseCreateTable refuses a line it doesn't understand", () => {
  assert.throws(() => parseCreateTable("T", "  FULLTEXT KEY `x` (`a`)"), /can't read this line/);
});

const DUMP = [
  "CREATE TABLE `T` (",
  "  `ID` int(11) NOT NULL,",
  "  `NAME` varchar(10) DEFAULT NULL,",
  "  PRIMARY KEY (`ID`)",
  ") ENGINE=InnoDB;",
  "INSERT INTO `T` VALUES (1,'a'),(2,NULL);",
  "INSERT INTO `T` VALUES (3,'c');",
].join("\r\n");

test("parseDump reads a Windows dump with several INSERT lines per table", () => {
  const t = parseDump(DUMP).get("T")!;
  assert.equal(t.rows.length, 3);
  assert.deepEqual(rowObject(t, t.rows[1]!), { ID: 2, NAME: null });
});

test("parseDump refuses a row with the wrong number of values", () => {
  assert.throws(() => parseDump(DUMP.replace("(3,'c')", "(3)")), /a row has 1 values for 2 columns/);
});
