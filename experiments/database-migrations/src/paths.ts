/** Where the tools read and write. */
import { fileURLToPath } from "node:url";

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

/** The newest dump of the legacy Jmix database (January 2026). */
export const DUMP = here("../../../legacy-mysql-db-schema-data/sql_scripts/yuvegan-entities-with-cities-v1-6.sql");
export const SCHEMA_MIGRATION = here("../migrations/0001_legacy_content.sql");
export const OUT = here("../out/");
export const SEED = here("../out/seed.sql");
/** The local database for prototypes and tests. */
export const LOCAL_DB = here("../out/yuveganlife-content.sqlite");
export const REPORT = here("../out/report.md");
