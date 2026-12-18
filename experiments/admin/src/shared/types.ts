/**
 * What the admin app knows about each table: one Resource per Jmix screen pair (list + edit).
 * The API (src/api) and the screens (src/web) both read the same definitions, as Jmix read its XML.
 */

export type Role = "admin" | "editor" | "moderator";

export type Kind = "text" | "int" | "real" | "bool" | "enum" | "ref" | "date" | "datetime";

/** Checks from the Jmix entity annotations (@Pattern, @Email, @Size). */
export type Format =
  | "year" //      four digits
  | "url" //       starts with http:// or https://
  | "urlOrPath" // a URL, a site path starting with /, or empty
  | "email";

export interface Field {
  label: string;
  kind: Kind;
  /** kind "enum": the name in ENUMS. */
  enum?: string;
  /** kind "ref": the resource it points at. */
  ref?: string;
  required?: true;
  /** Shown but never written by the client (IDs, audit columns, derived page names). */
  readOnly?: true;
  /** Writable when adding a record, then fixed (a city's name and province). */
  createOnly?: true;
  max?: number;
  format?: Format;
  /** Jmix inputPrompt: a hint shown under the input. */
  prompt?: string;
  /** Options limited by another field of the same form: the state picker shows the chosen country's states. */
  filterBy?: { field: string; column: string };
  /** A fixed limit on the options, e.g. only service types. */
  options?: Record<string, unknown>;
  /** Offered as a bulk action on the list ("Set status"). */
  bulk?: true;
}

/** A linked table shown on the edit screen (Jmix: a table inside a groupBox). */
export interface Child {
  resource: string;
  /** The child's column that points at this record. */
  target: string;
  label: string;
  columns: string[];
}

/** A list column made of linked rows' names (Jmix: a collection column in the browse table). */
export interface Computed {
  label: string;
  child: string;
  target: string;
  /** The child's reference whose title is shown; the child's own title when absent. */
  show?: string;
}

/** A filter that isn't a column: rows whose `column` points at a row of `table` where `match` = value. */
export interface VirtualFilter {
  label: string;
  column: string;
  table: string;
  match: string;
}

/** Jmix screen logic beyond fields: implemented in src/web/behaviours.tsx, checked on the server where it matters. */
export type Behaviour =
  | "closedYearStatus" //  company: a closed year sets the status to Closed (CompanyEdit)
  | "pageInfoFromUrl" //   company: a new URL fills the name and social links from the page (CompanyEdit)
  | "notesUrlDetails" //   a notes URL with no notes gives the notes "Details"
  | "featureSortOrder" //  picking a feature copies its sort order (CompanyProductFeatureEdit)
  | "sellUrlLookup" //     a store sell URL finds its store and short name by domain (StoreCarryProductEdit)
  | "productGroupType" //  product: group type options follow the type's category group (ProductEdit)
  | "linkDefaults"; //     links: the first page sub title and link type are picked for you

export interface Resource {
  table: string;
  /** The key column when it isn't `id` (the change log's `seq`). */
  idColumn?: string;
  label: string;
  /** The field that names a record (Jmix @InstanceName). */
  title: string;
  /** Rows of a shared table that belong to this resource (related_info_url's dtype); set on create. */
  where?: Record<string, string>;
  fields: Record<string, Field>;
  /** Browse table columns, in order. */
  list: string[];
  /** Edit form fields, in order. */
  form: string[];
  children?: Child[];
  computed?: Record<string, Computed>;
  virtualFilters?: Record<string, VirtualFilter>;
  /** Columns the search box looks in. */
  search: string[];
  /** The page name follows the name, by the Jmix rule (AppUtils.convertNameToPath). */
  slug?: { from: string; to: string };
  /** Values a new record starts with (Jmix InitEntityEvent). */
  defaults?: Record<string, string | number>;
  /** Cross-field checks (pure rules in src/shared/rules.ts). */
  checks?: ("yearOrder")[];
  behaviours?: Behaviour[];
  /** What else goes when a record is removed (Jmix @OnDeleteInverse): rows deleted, or references cleared. */
  onDelete?: { cascade?: [table: string, column: string][]; unlink?: [table: string, column: string][] };
  read: Role[];
  write: Role[];
  canCreate: boolean;
  canDelete: boolean;
  perPage: number;
}
