/**
 * Moves the legacy MySQL data into a local SQLite database, for prototypes and tests:
 *   out/seed.sql                  the data as INSERT statements (also loads into D1)
 *   out/yuveganlife-content.sqlite migrations + seed + local sign-in roles
 *   out/report.md                 rows per table, before and after
 *
 *   npm run migrate [-- --dump <file.sql>]
 */
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { buildDatabase, checkDatabase, migrationFiles } from "../src/build.ts";
import { DROPPED_TABLES, targetTables } from "../src/legacy.ts";
import { parseDump } from "../src/mysql-dump.ts";
import { DUMP, LOCAL_DB, OUT, REPORT, SEED } from "../src/paths.ts";
import { convertRows, seedSql } from "../src/seed.ts";

/** Local sign-ins for the admin app (DEV_USER_EMAIL). Never part of a migration: prod roles are set by hand. */
const LOCAL_ROLES = `INSERT INTO roles (email, role) VALUES
  ('owner@localhost', 'admin'), ('editor@localhost', 'editor'), ('helper@localhost', 'moderator');`;

const arg = process.argv.indexOf("--dump");
const dumpFile = arg > 0 ? process.argv[arg + 1]! : DUMP;
const started = Date.now();

const dump = parseDump(readFileSync(dumpFile, "utf8"));
const targets = targetTables(dump);
const rows = convertRows(dump, targets);
const seed = seedSql(targets, rows);

mkdirSync(OUT, { recursive: true });
writeFileSync(SEED, seed);
rmSync(LOCAL_DB, { force: true });
const db = buildDatabase(LOCAL_DB, migrationFiles().map((m) => m.sql), seed);
db.exec(LOCAL_ROLES);
const check = checkDatabase(db);
db.exec("VACUUM");
db.close();

const problems: string[] = [];
if (check.integrity !== "ok") problems.push(`integrity_check: ${check.integrity}`);
if (check.foreignKeyProblems.length) problems.push(`${check.foreignKeyProblems.length} rows point at missing rows`);
for (const t of targets) {
  const before = dump.get(t.source)!.rows.length;
  const after = check.counts[t.name] ?? 0;
  if (!["countries", "states", "cities"].includes(t.name) && after !== before) problems.push(`${t.name}: ${before} rows in the dump, ${after} moved`);
}

const mb = (f: string) => (statSync(f).size / 1e6).toFixed(1);
const lines = [
  `# Legacy data moved to SQLite`,
  ``,
  `- Dump: \`${dumpFile}\` (${mb(dumpFile)} MB)`,
  `- Database: \`${LOCAL_DB}\` (${mb(LOCAL_DB)} MB); seed \`${SEED}\` (${mb(SEED)} MB)`,
  `- Took ${((Date.now() - started) / 1000).toFixed(1)} s. Integrity: ${check.integrity}. Rows pointing at missing rows: ${check.foreignKeyProblems.length}.`,
  ``,
  `| Table | Rows in dump | Rows moved |`,
  `|---|---:|---:|`,
  ...targets.map((t) => `| ${t.name} | ${dump.get(t.source)!.rows.length} | ${check.counts[t.name] ?? 0} |`),
  ``,
  `Not moved (Jmix's own tables): ${[...DROPPED_TABLES].filter((t) => dump.has(t)).map((t) => `${t} (${dump.get(t)!.rows.length})`).join(", ")}.`,
  ``,
  problems.length ? `## Problems\n\n${problems.map((p) => `- ${p}`).join("\n")}` : `No problems found.`,
];
writeFileSync(REPORT, lines.join("\n") + "\n");
console.log(lines.join("\n"));
if (problems.length) process.exit(1);
