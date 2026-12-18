/**
 * A small content database for the admin tests: the real migrations (database-migrations/migrations)
 * with a few hand-made rows shaped like the legacy data.
 */
import { buildDatabase, migrationFiles } from "../../database-migrations/src/build.ts";
import { createApi } from "../../admin/src/api/app.ts";
import type { Fetcher } from "../../admin/src/api/page-info.ts";
import { sqliteDb } from "../../admin/src/api/sqlite-db.ts";

export const NOW = "2026-12-18T20:00:00.000Z";
export const OWNER = "owner@localhost"; // admin
export const EDITOR = "editor@localhost";
export const HELPER = "helper@localhost"; // moderator

const A = "'admin', '2024-01-01T00:00:00Z', 'admin', '2024-01-01T00:00:00Z'"; // created_by, created_date, last_modified_by, last_modified_date

export const FIXTURE = `
INSERT INTO roles (email, role) VALUES ('owner@localhost', 'admin'), ('editor@localhost', 'editor'), ('helper@localhost', 'moderator');
INSERT INTO countries (id, name, iso2, iso3, phonecode, region, subregion, emoji, translations, sort_order) VALUES
  (39, 'Canada', 'CA', 'CAN', '1', 'Americas', 'Northern America', '🇨🇦', '{"cn":"加拿大","es":"Canadá"}', 100),
  (233, 'United States', 'US', 'USA', '1', 'Americas', 'Northern America', '🇺🇸', NULL, 1000);
INSERT INTO states (id, name, country_id, country_code, iso2, type, translations, sort_order) VALUES
  (875, 'British Columbia', 39, 'CA', 'BC', 'province', NULL, 1000),
  (866, 'Ontario', 39, 'CA', 'ON', 'province', NULL, 1000),
  (1462, 'Washington', 233, 'US', 'WA', 'state', NULL, 1000);
INSERT INTO cities (id, name, state_id, state_code, country_id, country_code, latitude, longitude, translations, sort_order) VALUES
  (17145, 'Vancouver', 875, 'BC', 39, 'CA', 49.24966, -123.11934, NULL, 100),
  (17000, 'Burnaby', 875, 'BC', 39, 'CA', 49.26636, -122.95263, NULL, 100);
INSERT INTO org_cat (id, version, created_by, created_date, last_modified_by, last_modified_date, name, sort_order, entity_type) VALUES
  (1, 1, ${A}, 'Vegan eats', 100, 30), (2, 1, ${A}, 'Vegan shops', 200, 50);
INSERT INTO top_level_subject (id, subject_name, version) VALUES (1, 'Food', 1), (5, 'Services', 1);
INSERT INTO prod_cat_group_name (id, version, created_by, created_date, last_modified_by, last_modified_date, name, sort_order, notes) VALUES
  (1, 1, ${A}, 'Plant milks', 1, NULL);
INSERT INTO prod_cat_group_type (id, version, created_by, created_date, last_modified_by, last_modified_date, name, sort_order, belonged_group_name_id, notes) VALUES
  (1, 1, ${A}, 'Oat', 1, 1, NULL), (2, 1, ${A}, 'Soy', 2, 1, NULL);
INSERT INTO product_category (id, sort_order, product_category_name, belonged_subject_id, version, created_by, created_date, last_modified_by, last_modified_date, prod_cat_group_name_id, page_url) VALUES
  (10, 10, 'Milks', 1, 1, ${A}, 1, 'milks'), (20, 20, 'Health services', 5, 1, ${A}, NULL, 'health-services');
INSERT INTO product_type (id, product_type_name, belonged_product_category, version, created_by, created_date, last_modified_by, last_modified_date, sort_order, prod_type_use, page_url, type_desc) VALUES
  (100, 'Oat milk', 10, 1, ${A}, 10, 10, 'oat-milk', ''), (200, 'Dietitians', 20, 1, ${A}, 20, 15, 'dietitians', '');
INSERT INTO product_feature (id, feature_name, sort_order, feature_type) VALUES (1, 'Organic', 10, 10), (2, 'Fair trade', 20, 10);
INSERT INTO company (id, company_name, created_by, created_date, last_modified_by, last_modified_date, sort_order, company_status, location_city_id, location_country_id, location_state_id, company_url, if_vegan_company, if_woman_owned, belonged_org_cat_id, page_url, start_date, notes) VALUES
  (1, 'Folke', ${A}, 100, 10, 17145, 39, 875, 'https://folke.ca', 1, 0, 1, 'folke', '2019', 'no'),
  (2, 'Big Food Inc.', ${A}, 100, 10, NULL, 233, 1462, 'https://bigfood.example', 0, 0, 2, 'big-food-inc', NULL, 'no');
INSERT INTO brand (id, brand_name, belonged_company_id, version, ${"created_by, created_date, last_modified_by, last_modified_date"}, sort_order, if_affliate_program, if_vegan_brand, page_url) VALUES
  (1, 'Folke Foods', 1, 3, ${A}, 100, 0, 1, 'folke-foods');
INSERT INTO company_product_feature (id, company_id, product_feature_id, sort_order, version, created_by, created_date, last_modified_by, last_modified_date, notes) VALUES
  (1, 1, 1, 10, 1, ${A}, NULL), (2, 1, 2, 20, 1, ${A}, NULL);
INSERT INTO page_sub_title (id, version, created_by, created_date, last_modified_by, last_modified_date, name, sort_order) VALUES (1, 1, ${A}, 'Guides', 1);
INSERT INTO related_info_url_type (id, version, created_by, created_date, last_modified_by, last_modified_date, name, sort_order) VALUES (1, 1, ${A}, 'Article', 1);
INSERT INTO related_info_url (id, dtype, version, created_by, created_date, last_modified_by, last_modified_date, name, url, belonged_product_type_id, belonged_product_feature_id, page_sub_title_id, related_info_url_type_id, sor_order) VALUES
  (1, 'RelatedInfoUrlProdType', 1, ${A}, 'Oat milk guide', 'https://example.org/oat', 100, NULL, 1, 1, 100),
  (2, 'RelatedInfoUrlProdFeature', 1, ${A}, 'Organic guide', 'https://example.org/organic', NULL, 1, 1, 1, 1000);
INSERT INTO store (id, store_name, if_vegan_store, store_url, location_country_id, version, ${"created_by, created_date, last_modified_by, last_modified_date"}, store_status, store_format, sale_to_regions, sort_order, page_url, if_contacted) VALUES
  (1, 'Etsy', 0, 'https://www.etsy.com', 39, 1, ${A}, 10, 10, 'World', 1000, 'etsy', 0);
INSERT INTO store_multi_url_and_short_name (id, short_name, url_domain, default_sort_order, store_id, version) VALUES (1, 'Etsy CA', 'etsy.com/ca', 500, 1, 1);
INSERT INTO product (id, product_name, belonged_brand_id, belonged_product_type_id, version, ${"created_by, created_date, last_modified_by, last_modified_date"}, sort_order, prod_cat_group_type_id, page_url) VALUES
  (1, 'Oat Barista', 1, 100, 1, ${A}, 100, 1, 'oat-barista');
`;

export function testDb() {
  const raw = buildDatabase(":memory:", migrationFiles().map((m) => m.sql), FIXTURE);
  return { raw, db: sqliteDb(raw) };
}

export function setup(opts: { fetcher?: Fetcher } = {}) {
  const { raw, db } = testDb();
  const api = createApi({ db, now: () => NOW, fetcher: opts.fetcher });
  const call = async (method: string, path: string, o: { as?: string | null; body?: unknown } = {}) => {
    const headers: Record<string, string> = {};
    if (o.as !== null) headers["Cf-Access-Authenticated-User-Email"] = o.as ?? OWNER;
    if (o.body !== undefined) headers["Content-Type"] = "application/json";
    const res = await api.request(path, { method, headers, body: o.body === undefined ? undefined : JSON.stringify(o.body) });
    return { status: res.status, json: (await res.json()) as any }; // eslint-disable-line @typescript-eslint/no-explicit-any
  };
  const q = (o: Record<string, unknown>) => new URLSearchParams(Object.entries(o).map(([k, v]) => [k, JSON.stringify(v)])).toString();
  const one = <T>(sql: string) => raw.prepare(sql).get() as T;
  const all = (sql: string) => raw.prepare(sql).all() as Record<string, unknown>[];
  return { raw, db, call, q, one, all };
}
