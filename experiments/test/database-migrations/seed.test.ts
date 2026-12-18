import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import { targetTables } from "../../database-migrations/src/legacy.ts";
import { parseDump } from "../../database-migrations/src/mysql-dump.ts";
import { schemaSql } from "../../database-migrations/src/schema-sql.ts";
import { convertRows, insertStatements, isoUtc, keptPlaces, seedSql, sqlValue } from "../../database-migrations/src/seed.ts";

const DUMP_SQL = String.raw`CREATE TABLE ${"`countries`"} (
  ${"`id`"} int(11) NOT NULL AUTO_INCREMENT,
  ${"`name`"} varchar(100) NOT NULL,
  ${"`iso2`"} char(2) DEFAULT NULL,
  ${"`iso3`"} char(3) DEFAULT NULL,
  ${"`phonecode`"} varchar(255) DEFAULT NULL,
  ${"`region`"} varchar(255) DEFAULT NULL,
  ${"`subregion`"} varchar(255) DEFAULT NULL,
  ${"`translations`"} text,
  ${"`emoji`"} varchar(191) DEFAULT NULL,
  ${"`emojiU`"} varchar(191) DEFAULT NULL,
  ${"`SORT_ORDER`"} smallint(6) NOT NULL,
  PRIMARY KEY (${"`id`"})
) ENGINE=InnoDB;
CREATE TABLE ${"`states`"} (
  ${"`id`"} int(11) NOT NULL AUTO_INCREMENT,
  ${"`name`"} varchar(255) NOT NULL,
  ${"`country_id`"} int(11) NOT NULL,
  ${"`country_code`"} char(2) NOT NULL,
  ${"`iso2`"} varchar(255) DEFAULT NULL,
  ${"`type`"} varchar(191) DEFAULT NULL,
  ${"`SORT_ORDER`"} smallint(6) NOT NULL,
  PRIMARY KEY (${"`id`"}),
  CONSTRAINT ${"`fk_s`"} FOREIGN KEY (${"`country_id`"}) REFERENCES ${"`countries`"} (${"`id`"})
) ENGINE=InnoDB;
CREATE TABLE ${"`cities`"} (
  ${"`id`"} int(11) NOT NULL AUTO_INCREMENT,
  ${"`name`"} varchar(255) NOT NULL,
  ${"`state_id`"} int(11) NOT NULL,
  ${"`state_code`"} varchar(255) NOT NULL,
  ${"`country_id`"} int(11) NOT NULL,
  ${"`country_code`"} char(2) NOT NULL,
  ${"`latitude`"} decimal(10,8) NOT NULL,
  ${"`longitude`"} decimal(11,8) NOT NULL,
  ${"`SORT_ORDER`"} smallint(6) NOT NULL,
  PRIMARY KEY (${"`id`"}),
  CONSTRAINT ${"`fk_c1`"} FOREIGN KEY (${"`state_id`"}) REFERENCES ${"`states`"} (${"`id`"}),
  CONSTRAINT ${"`fk_c2`"} FOREIGN KEY (${"`country_id`"}) REFERENCES ${"`countries`"} (${"`id`"})
) ENGINE=InnoDB;
CREATE TABLE ${"`COMPANY`"} (
  ${"`ID`"} bigint(20) NOT NULL AUTO_INCREMENT,
  ${"`COMPANY_NAME`"} varchar(255) NOT NULL,
  ${"`IF_VEGAN_COMPANY`"} bit(1) NOT NULL,
  ${"`CREATED_DATE`"} datetime DEFAULT NULL,
  ${"`LOCATION_CITY_ID`"} int(11) DEFAULT NULL,
  ${"`BOUGHT_BY_COMPANY_ID`"} bigint(20) DEFAULT NULL,
  PRIMARY KEY (${"`ID`"}),
  CONSTRAINT ${"`fk_city`"} FOREIGN KEY (${"`LOCATION_CITY_ID`"}) REFERENCES ${"`cities`"} (${"`id`"}),
  CONSTRAINT ${"`fk_buy`"} FOREIGN KEY (${"`BOUGHT_BY_COMPANY_ID`"}) REFERENCES ${"`COMPANY`"} (${"`ID`"})
) ENGINE=InnoDB;
INSERT INTO ${"`countries`"} VALUES (39,'Canada','CA','CAN','1','Americas','Northern America','{"cn":"加拿大","fr":"Canada","es":"Canadá"}','??','U+1F1E8 U+1F1E6',100),(75,'France','FR','FRA','33','Europe','Western Europe',NULL,'??','U+1F1EB U+1F1F7',1000);
INSERT INTO ${"`states`"} VALUES (875,'British Columbia',39,'CA','BC','province',1000),(4796,'Ile-de-France',75,'FR','IDF','region',1000);
INSERT INTO ${"`cities`"} VALUES (17145,'Vancouver',875,'BC',39,'CA',49.24966,-123.11934,1000),(17999,'Unused',875,'BC',39,'CA',49,-123,1000),(44000,'Paris',4796,'IDF',75,'FR',48.85,2.35,1000);
INSERT INTO ${"`COMPANY`"} VALUES (1,'Folke',_binary '` + "\x01" + String.raw`','2024-03-02 23:31:07',17145,2),(2,'Big Food',_binary '\0','0000-00-00 00:00:00',NULL,NULL);
`;

const dump = parseDump(DUMP_SQL);
const targets = targetTables(dump);
const rows = convertRows(dump, targets);

test("isoUtc turns MySQL datetimes into UTC ISO text; the zero date becomes null", () => {
  assert.equal(isoUtc("2024-03-02 23:31:07"), "2024-03-02T23:31:07Z");
  assert.equal(isoUtc("2024-03-02 23:31:07.250"), "2024-03-02T23:31:07.250Z");
  assert.equal(isoUtc("0000-00-00 00:00:00"), null);
  assert.equal(isoUtc(null), null);
  assert.throws(() => isoUtc("March 2"), /Not a MySQL datetime/);
});

test("convertRows turns bits into 0/1 and datetimes into ISO; vegan_end_year starts empty", () => {
  assert.deepEqual(rows.get("company"), [
    { id: 1, company_name: "Folke", if_vegan_company: 1, created_date: "2024-03-02T23:31:07Z", location_city_id: 17145, bought_by_company_id: 2, vegan_end_year: "" },
    { id: 2, company_name: "Big Food", if_vegan_company: 0, created_date: null, location_city_id: null, bought_by_company_id: null, vegan_end_year: "" },
  ]);
});

test("convertRows rebuilds flags and keeps only Chinese and Spanish names", () => {
  assert.deepEqual(rows.get("countries")![0], {
    id: 39, name: "Canada", iso2: "CA", iso3: "CAN", phonecode: "1", region: "Americas", subregion: "Northern America",
    emoji: "🇨🇦", translations: '{"cn":"加拿大","es":"Canadá"}', sort_order: 100,
  });
});

test("place usage is found through foreign keys: only the city a company uses is kept", () => {
  const kept = keptPlaces(dump, targets);
  assert.deepEqual([...kept.cities], [17145]);
  assert.deepEqual([...kept.states], [875], "states of countries in use");
  assert.deepEqual(rows.get("cities")!.map((r) => r.name), ["Vancouver"]);
  assert.deepEqual(rows.get("states")!.map((r) => r.translations), [null], "new column, empty for now");
});

test("sqlValue quotes text, writes NULL, refuses NUL characters and non-finite numbers", () => {
  assert.equal(sqlValue("Ben & Jerry's"), "'Ben & Jerry''s'");
  assert.equal(sqlValue(null), "NULL");
  assert.equal(sqlValue(-1.5), "-1.5");
  assert.throws(() => sqlValue("a\0b"), /NUL/);
  assert.throws(() => sqlValue(Number.NaN), /finite/);
});

test("insertStatements splits rows so no statement is over the limit", () => {
  const t = targets.find((x) => x.name === "company")!;
  const many = Array.from({ length: 300 }, (_, i) => ({ id: i + 1, company_name: `Company ${i} ${"x".repeat(50)}`, if_vegan_company: 0, created_date: null, location_city_id: null, bought_by_company_id: null }));
  const stmts = insertStatements(t, many, 4_000);
  assert.ok(stmts.length > 1);
  for (const s of stmts) assert.ok(Buffer.byteLength(s) <= 4_000, `${Buffer.byteLength(s)} bytes`);
  assert.equal(stmts.join("").match(/\('?\d+/g)?.length, 300, "every row is written once");
  assert.throws(() => insertStatements(t, many, 50), /one row alone/);
});

test("the seed loads, parents first, with a company pointing at a later company", () => {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");
  db.exec(schemaSql(targets, "-- test"));
  db.exec("BEGIN");
  db.exec(seedSql(targets, rows));
  db.exec("COMMIT");
  assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM company").get() as { n: number }).n, 2);
});
