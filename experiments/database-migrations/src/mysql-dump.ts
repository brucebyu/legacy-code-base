/**
 * Reads a mysqldump file: each table's definition (columns, keys, foreign keys) and its rows.
 * Values come back as MySQL wrote them: strings, numbers, null, or a bit (0 or 1) for `_binary '…'`.
 */

export interface DumpColumn {
  name: string;
  /** The MySQL type as written, lowercased: "varchar(255)", "bit(1)", "datetime" … */
  type: string;
  notNull: boolean;
  /** The DEFAULT as written (quotes removed); null for DEFAULT NULL; undefined when there is none. */
  default?: string | null;
  autoIncrement: boolean;
}

export interface DumpKey {
  name: string;
  columns: string[];
}

export interface DumpForeignKey extends DumpKey {
  refTable: string;
  refColumns: string[];
  /** "CASCADE", "SET NULL" … ; undefined means MySQL's default (refuse the delete). */
  onDelete?: string;
}

export type DumpValue = string | number | null;

export interface DumpTable {
  name: string;
  columns: DumpColumn[];
  primaryKey: string[];
  uniques: DumpKey[];
  indexes: DumpKey[];
  foreignKeys: DumpForeignKey[];
  rows: DumpValue[][];
}

export function parseDump(text: string): Map<string, DumpTable> {
  const sql = text.replace(/\r\n/g, "\n"); // dumps made on Windows
  const tables = new Map<string, DumpTable>();

  for (const m of sql.matchAll(/CREATE TABLE `([^`]+)` \(\n([\s\S]*?)\n\) ENGINE/g)) {
    const [, name, body] = m as unknown as [string, string, string];
    tables.set(name, parseCreateTable(name, body));
  }

  // mysqldump writes one INSERT line per chunk of rows: INSERT INTO `T` VALUES (…),(…);
  for (const m of sql.matchAll(/^INSERT INTO `([^`]+)` VALUES (.*);$/gm)) {
    const [, name, values] = m as unknown as [string, string, string];
    const table = tables.get(name);
    if (!table) throw new Error(`INSERT into ${name} before its CREATE TABLE`);
    for (const row of parseValues(values)) {
      if (row.length !== table.columns.length) {
        throw new Error(`${name}: a row has ${row.length} values for ${table.columns.length} columns`);
      }
      table.rows.push(row);
    }
  }
  return tables;
}

const names = (s: string) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);

/** The lines between `CREATE TABLE `x` (` and `) ENGINE`. */
export function parseCreateTable(name: string, body: string): DumpTable {
  const table: DumpTable = { name, columns: [], primaryKey: [], uniques: [], indexes: [], foreignKeys: [], rows: [] };
  for (const raw of body.split("\n")) {
    const line = raw.trim().replace(/,$/, "");
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^`([^`]+)` (\w+(?:\([^)]*\))?)(.*)$/))) {
      const rest = m[3]!;
      const def = rest.match(/ DEFAULT (NULL|'((?:[^']|'')*)'|[\w.()-]+)/);
      table.columns.push({
        name: m[1]!,
        type: m[2]!.toLowerCase(),
        notNull: / NOT NULL/.test(rest),
        default: def ? (def[1] === "NULL" ? null : def[2] !== undefined ? def[2].replace(/''/g, "'") : def[1]) : undefined,
        autoIncrement: / AUTO_INCREMENT/.test(rest),
      });
    } else if ((m = line.match(/^PRIMARY KEY \((.*)\)$/))) {
      table.primaryKey = names(m[1]!);
    } else if ((m = line.match(/^UNIQUE KEY `([^`]+)` \((.*)\)$/))) {
      table.uniques.push({ name: m[1]!, columns: names(m[2]!) });
    } else if ((m = line.match(/^KEY `([^`]+)` \((.*)\)$/))) {
      table.indexes.push({ name: m[1]!, columns: names(m[2]!) });
    } else if ((m = line.match(/^CONSTRAINT `([^`]+)` FOREIGN KEY \(([^)]*)\) REFERENCES `([^`]+)` \(([^)]*)\)(.*)$/))) {
      const onDelete = m[5]!.match(/ON DELETE (CASCADE|SET NULL|RESTRICT|NO ACTION)/)?.[1];
      table.foreignKeys.push({ name: m[1]!, columns: names(m[2]!), refTable: m[3]!, refColumns: names(m[4]!), onDelete });
    } else if (line !== "") {
      throw new Error(`${name}: can't read this line of CREATE TABLE: ${line}`);
    }
  }
  return table;
}

const ESCAPES: Record<string, string> = { "0": "\0", n: "\n", r: "\r", t: "\t", Z: "\x1a", b: "\b" };

/** Parses `(1,'a',NULL),(2,'b\'c',_binary '\0')` into rows. */
export function parseValues(s: string): DumpValue[][] {
  const rows: DumpValue[][] = [];
  let i = 0;

  const fail = (what: string): never => {
    throw new Error(`Bad VALUES at ${i}: ${what} near ${JSON.stringify(s.slice(i, i + 40))}`);
  };

  const quoted = (): string => {
    // s[i] is the opening quote
    i++;
    let out = "";
    for (;;) {
      if (i >= s.length) fail("unterminated string");
      const c = s[i]!;
      if (c === "\\") {
        const next = s[i + 1] ?? fail("dangling backslash");
        out += ESCAPES[next] ?? next;
        i += 2;
      } else if (c === "'") {
        if (s[i + 1] === "'") {
          out += "'";
          i += 2;
        } else {
          i++;
          return out;
        }
      } else {
        out += c;
        i++;
      }
    }
  };

  const value = (): DumpValue => {
    if (s[i] === "'") return quoted();
    if (s.startsWith("_binary ", i)) {
      i += "_binary ".length;
      if (s[i] !== "'") fail("expected a quote after _binary");
      const bytes = quoted();
      // bit(1): mysqldump writes the raw byte, so '\0' is false and '\x01' is true.
      return bytes.length === 0 ? 0 : bytes.charCodeAt(0);
    }
    const m = /^(NULL|-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?)/.exec(s.slice(i, i + 40));
    if (!m) return fail("unknown value");
    i += m[1]!.length;
    return m[1] === "NULL" ? null : Number(m[1]);
  };

  while (i < s.length) {
    if (s[i] !== "(") fail("expected (");
    i++;
    const row: DumpValue[] = [];
    for (;;) {
      row.push(value());
      if (s[i] === ",") i++;
      else if (s[i] === ")") {
        i++;
        break;
      } else fail("expected , or )");
    }
    rows.push(row);
    if (s[i] === ",") i++;
    else if (i < s.length) fail("expected , between rows");
  }
  return rows;
}

/** One row as an object keyed by column name. */
export function rowObject(table: DumpTable, row: DumpValue[]): Record<string, DumpValue> {
  return Object.fromEntries(table.columns.map((c, k) => [c.name, row[k] ?? null]));
}
