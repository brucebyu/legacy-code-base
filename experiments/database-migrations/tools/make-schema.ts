/**
 * Writes migrations/0001_legacy_content.sql from the dump's table definitions.
 * Run it only before 0001 is applied anywhere: once applied, a migration never changes (AGENTS.md).
 *
 *   npm run schema
 */
import { readFileSync, writeFileSync } from "node:fs";
import { targetTables } from "../src/legacy.ts";
import { parseDump } from "../src/mysql-dump.ts";
import { DUMP, SCHEMA_MIGRATION } from "../src/paths.ts";
import { SCHEMA_HEADER, schemaSql } from "../src/schema-sql.ts";

const dump = parseDump(readFileSync(DUMP, "utf8"));
writeFileSync(SCHEMA_MIGRATION, schemaSql(targetTables(dump), SCHEMA_HEADER));
console.log(`Wrote ${SCHEMA_MIGRATION}`);
