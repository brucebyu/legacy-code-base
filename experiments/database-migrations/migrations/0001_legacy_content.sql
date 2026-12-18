-- The legacy content tables, moved from the Jmix MySQL database (dump yuvegan-entities-with-cities-v1-6,
-- plus changelog 2026/01/13: vegan_end_year). Made by `npm run schema` (tools/make-schema.ts).
--
-- Same tables and columns as MySQL, names lowercased (typos such as sor_order and
-- store_muliti_url_and_short_name_id kept, so the Jmix mapping still lines up). Changes:
--   * Jmix's own tables (users, roles, screen settings, Liquibase) are not moved.
--   * countries, states and cities keep only the columns the site uses, plus translations
--     (Chinese "cn" and Spanish "es" names). Which rows are kept: rule PL-1 in src/places.ts.
--   * Types: INTEGER, TEXT, REAL. bit(1) is INTEGER 0 or 1. Times are UTC text: 2024-03-02T23:31:07Z.
--   * Unique text columns compare without letter case, as MySQL's utf8mb4_unicode_ci did.
--   * IDs use AUTOINCREMENT: a deleted row's ID is never reused.

CREATE TABLE org_cat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL COLLATE NOCASE,
  sort_order INTEGER,
  entity_type INTEGER NOT NULL,
  UNIQUE (name)
);

CREATE TABLE countries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  iso2 TEXT,
  iso3 TEXT,
  phonecode TEXT,
  region TEXT,
  subregion TEXT,
  emoji TEXT,
  translations TEXT,
  sort_order INTEGER NOT NULL
);

CREATE TABLE states (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  country_id INTEGER NOT NULL,
  country_code TEXT NOT NULL,
  iso2 TEXT,
  type TEXT,
  translations TEXT,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (country_id) REFERENCES countries (id)
);
CREATE INDEX states__country_region ON states (country_id);

CREATE TABLE cities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  state_id INTEGER NOT NULL,
  state_code TEXT NOT NULL,
  country_id INTEGER NOT NULL,
  country_code TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  translations TEXT,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (state_id) REFERENCES states (id),
  FOREIGN KEY (country_id) REFERENCES countries (id)
);
CREATE INDEX cities__cities_test_ibfk_1 ON cities (state_id);
CREATE INDEX cities__cities_test_ibfk_2 ON cities (country_id);

CREATE TABLE company (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_name TEXT NOT NULL COLLATE NOCASE,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  sort_order INTEGER,
  company_status INTEGER,
  location_city_id INTEGER,
  location_country_id INTEGER,
  location_state_id INTEGER,
  company_url TEXT NOT NULL,
  start_date TEXT,
  general_contact_email TEXT,
  if_vegan_company INTEGER NOT NULL CHECK (if_vegan_company IN (0, 1)),
  bought_by_company_id INTEGER,
  bought_by_year TEXT,
  company_desc TEXT,
  contact_person_email TEXT,
  contact_person_name TEXT,
  contact_person_position INTEGER,
  if_woman_owned INTEGER NOT NULL CHECK (if_woman_owned IN (0, 1)),
  public_stock_info TEXT,
  contact_person_linkedin TEXT,
  contact_person_twitter TEXT,
  contact_history TEXT,
  sale_to_regions TEXT,
  notes TEXT,
  parent_company TEXT,
  belonged_org_cat_id INTEGER,
  page_url TEXT DEFAULT '',
  previous_names TEXT DEFAULT '',
  if_contacted INTEGER CHECK (if_contacted IN (0, 1)),
  company_social1 TEXT DEFAULT '',
  company_social2 TEXT DEFAULT '',
  company_social3 TEXT DEFAULT '',
  company_review_url1 TEXT DEFAULT '',
  company_review_url2 TEXT DEFAULT '',
  closed_year TEXT DEFAULT '',
  address TEXT DEFAULT '',
  parent_company_url TEXT DEFAULT '',
  company_job_url TEXT DEFAULT '',
  extra_field1 TEXT DEFAULT '',
  company_name_local TEXT,
  vegan_year TEXT DEFAULT '',
  vegan_end_year TEXT DEFAULT '',
  UNIQUE (company_name),
  FOREIGN KEY (belonged_org_cat_id) REFERENCES org_cat (id),
  FOREIGN KEY (bought_by_company_id) REFERENCES company (id),
  FOREIGN KEY (location_city_id) REFERENCES cities (id),
  FOREIGN KEY (location_country_id) REFERENCES countries (id),
  FOREIGN KEY (location_state_id) REFERENCES states (id)
);
CREATE INDEX company__idx_company_location_city ON company (location_city_id);
CREATE INDEX company__idx_company_location_country ON company (location_country_id);
CREATE INDEX company__idx_company_location_state ON company (location_state_id);
CREATE INDEX company__idx_company_bought_by_company ON company (bought_by_company_id);
CREATE INDEX company__idx_company_belonged_org_cat ON company (belonged_org_cat_id);

CREATE TABLE brand (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brand_name TEXT NOT NULL COLLATE NOCASE,
  belonged_company_id INTEGER,
  version INTEGER NOT NULL,
  last_modified_by TEXT,
  last_modified_date TEXT,
  created_by TEXT,
  created_date TEXT,
  sort_order INTEGER,
  affliate_program_url TEXT,
  amazon_program_url TEXT,
  coupon_code TEXT,
  if_affliate_program INTEGER NOT NULL CHECK (if_affliate_program IN (0, 1)),
  brand_start_year TEXT,
  abillion_review_url TEXT,
  brand_desc TEXT,
  direct_sell_url TEXT,
  open_food_facts_url TEXT,
  direct_sell_to_regions TEXT,
  amazon_au_program_url TEXT,
  amazon_ca_program_url TEXT,
  amazon_uk_program_url TEXT,
  if_vegan_brand INTEGER NOT NULL CHECK (if_vegan_brand IN (0, 1)),
  direct_desc_url TEXT,
  notes TEXT,
  page_url TEXT DEFAULT '',
  UNIQUE (brand_name, belonged_company_id),
  FOREIGN KEY (belonged_company_id) REFERENCES company (id)
);
CREATE INDEX brand__idx_brand_belonged_company ON brand (belonged_company_id);

CREATE TABLE product_feature (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  feature_name TEXT NOT NULL COLLATE NOCASE,
  sort_order INTEGER,
  feature_type INTEGER NOT NULL,
  UNIQUE (feature_name)
);

CREATE TABLE brand_product_feature (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brand_id INTEGER NOT NULL,
  product_feature_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  notes TEXT,
  UNIQUE (brand_id, product_feature_id),
  FOREIGN KEY (brand_id) REFERENCES brand (id),
  FOREIGN KEY (product_feature_id) REFERENCES product_feature (id) ON DELETE CASCADE
);
CREATE INDEX brand_product_feature__idx_brand_product_feature_brand ON brand_product_feature (brand_id);
CREATE INDEX brand_product_feature__idx_brand_product_feature_product_feature ON brand_product_feature (product_feature_id);

CREATE TABLE company_product_feature (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_id INTEGER NOT NULL,
  product_feature_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  notes TEXT,
  notes_url TEXT DEFAULT '',
  FOREIGN KEY (company_id) REFERENCES company (id),
  FOREIGN KEY (product_feature_id) REFERENCES product_feature (id) ON DELETE CASCADE
);
CREATE INDEX company_product_feature__idx_company_product_feature_company ON company_product_feature (company_id);
CREATE INDEX company_product_feature__idx_company_product_feature_product_feature ON company_product_feature (product_feature_id);

CREATE TABLE top_level_subject (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subject_name TEXT NOT NULL COLLATE NOCASE,
  version INTEGER NOT NULL,
  UNIQUE (subject_name)
);

CREATE TABLE prod_cat_group_name (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL COLLATE NOCASE,
  sort_order INTEGER,
  notes TEXT,
  UNIQUE (name)
);

CREATE TABLE product_category (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sort_order INTEGER,
  product_category_name TEXT NOT NULL COLLATE NOCASE,
  belonged_subject_id INTEGER,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  prod_cat_group_name_id INTEGER,
  page_url TEXT DEFAULT '',
  UNIQUE (product_category_name),
  FOREIGN KEY (belonged_subject_id) REFERENCES top_level_subject (id) ON DELETE SET NULL,
  FOREIGN KEY (prod_cat_group_name_id) REFERENCES prod_cat_group_name (id)
);
CREATE INDEX product_category__idx_product_category_belonged_subject ON product_category (belonged_subject_id);
CREATE INDEX product_category__idx_product_category_prod_cat_group_name ON product_category (prod_cat_group_name_id);

CREATE TABLE product_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_type_name TEXT NOT NULL COLLATE NOCASE,
  belonged_product_category INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  sort_order INTEGER,
  prod_type_use INTEGER DEFAULT 10,
  page_url TEXT DEFAULT '',
  type_desc TEXT DEFAULT '',
  UNIQUE (product_type_name),
  FOREIGN KEY (belonged_product_category) REFERENCES product_category (id)
);
CREATE INDEX product_type__idx_product_type_belonged_product_category ON product_type (belonged_product_category);

CREATE TABLE company_product_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_id INTEGER NOT NULL,
  product_type_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  notes TEXT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  notes_url TEXT DEFAULT '',
  service_cost_type INTEGER,
  UNIQUE (company_id, product_type_id),
  FOREIGN KEY (company_id) REFERENCES company (id),
  FOREIGN KEY (product_type_id) REFERENCES product_type (id) ON DELETE CASCADE
);
CREATE INDEX company_product_type__idx_company_product_type_company ON company_product_type (company_id);
CREATE INDEX company_product_type__idx_company_product_type_product_type ON company_product_type (product_type_id);

CREATE TABLE continents (
  code TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL
);

CREATE TABLE org (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  org_url TEXT,
  sort_order INTEGER,
  notes TEXT,
  location_country_id INTEGER NOT NULL,
  location_state_id INTEGER,
  location_city_id INTEGER,
  if_vegan_org INTEGER NOT NULL CHECK (if_vegan_org IN (0, 1)),
  start_year TEXT,
  general_contact_email TEXT,
  contact_person_name TEXT,
  contact_person_position INTEGER,
  contact_person_linked_in TEXT,
  org_status INTEGER,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  affiliate_program_url TEXT,
  org_desc TEXT,
  if_woman_owned INTEGER CHECK (if_woman_owned IN (0, 1)),
  org_url_2 TEXT,
  bought_by_company TEXT,
  bought_year TEXT,
  parent_company TEXT,
  belonged_org_cat_id INTEGER,
  service_to_regions TEXT,
  public_stock_info TEXT,
  FOREIGN KEY (belonged_org_cat_id) REFERENCES org_cat (id),
  FOREIGN KEY (location_city_id) REFERENCES cities (id),
  FOREIGN KEY (location_country_id) REFERENCES countries (id),
  FOREIGN KEY (location_state_id) REFERENCES states (id)
);
CREATE INDEX org__idx_org_location_city ON org (location_city_id);
CREATE INDEX org__idx_org_location_country ON org (location_country_id);
CREATE INDEX org__idx_org_location_state ON org (location_state_id);
CREATE INDEX org__idx_org_belonged_org_cat ON org (belonged_org_cat_id);

CREATE TABLE page_sub_title (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE prod_cat_group_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL,
  sort_order INTEGER,
  belonged_group_name_id INTEGER NOT NULL,
  notes TEXT,
  FOREIGN KEY (belonged_group_name_id) REFERENCES prod_cat_group_name (id)
);
CREATE INDEX prod_cat_group_type__idx_prod_cat_group_type_belonged_group_name ON prod_cat_group_type (belonged_group_name_id);

CREATE TABLE product (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_name TEXT NOT NULL COLLATE NOCASE,
  belonged_brand_id INTEGER,
  belonged_product_type_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  sort_order INTEGER,
  amazon_url TEXT,
  direct_sell_url TEXT,
  open_food_facts_url TEXT,
  amazon_aus_url TEXT,
  amazon_ca_url TEXT,
  amazon_uk_url TEXT,
  abillion_review_url TEXT,
  direct_desc_url TEXT,
  direct_sell_url_2 TEXT,
  notes TEXT,
  prod_cat_group_type_id INTEGER,
  page_url TEXT DEFAULT '',
  UNIQUE (product_name, belonged_brand_id),
  FOREIGN KEY (belonged_brand_id) REFERENCES brand (id),
  FOREIGN KEY (belonged_product_type_id) REFERENCES product_type (id),
  FOREIGN KEY (prod_cat_group_type_id) REFERENCES prod_cat_group_type (id)
);
CREATE INDEX product__idx_product_belonged_brand ON product (belonged_brand_id);
CREATE INDEX product__idx_product_belonged_product_type ON product (belonged_product_type_id);
CREATE INDEX product__idx_product_prod_cat_group_type ON product (prod_cat_group_type_id);

CREATE TABLE product_has_product_feature (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  product_feature_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  sort_order INTEGER NOT NULL,
  notes TEXT,
  FOREIGN KEY (product_id) REFERENCES product (id),
  FOREIGN KEY (product_feature_id) REFERENCES product_feature (id)
);
CREATE INDEX product_has_product_feature__idx_product_has_product_feature_product ON product_has_product_feature (product_id);
CREATE INDEX product_has_product_feature__idx_product_has_product_feature_product_feature ON product_has_product_feature (product_feature_id);

CREATE TABLE related_info_url_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL
);

CREATE TABLE related_info_url (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dtype TEXT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  name TEXT NOT NULL,
  url TEXT NOT NULL COLLATE NOCASE,
  web_site TEXT,
  publish_date_time TEXT,
  notes TEXT,
  sor_order INTEGER,
  belonged_product_type_id INTEGER,
  belonged_prod_cate_id INTEGER,
  belonged_top_subject_id INTEGER,
  author TEXT,
  desc_ TEXT,
  belonged_product_feature_id INTEGER,
  page_sub_title_id INTEGER,
  related_info_url_type_id INTEGER,
  UNIQUE (page_sub_title_id, url),
  FOREIGN KEY (belonged_product_feature_id) REFERENCES product_feature (id),
  FOREIGN KEY (belonged_product_type_id) REFERENCES product_type (id),
  FOREIGN KEY (belonged_prod_cate_id) REFERENCES product_category (id),
  FOREIGN KEY (belonged_top_subject_id) REFERENCES top_level_subject (id),
  FOREIGN KEY (page_sub_title_id) REFERENCES page_sub_title (id),
  FOREIGN KEY (related_info_url_type_id) REFERENCES related_info_url_type (id)
);
CREATE INDEX related_info_url__idx_related_info_url_belonged_product_type ON related_info_url (belonged_product_type_id);
CREATE INDEX related_info_url__idx_related_info_url_belonged_prod_cate ON related_info_url (belonged_prod_cate_id);
CREATE INDEX related_info_url__idx_related_info_url_belonged_top_subject ON related_info_url (belonged_top_subject_id);
CREATE INDEX related_info_url__idx_related_info_url_belonged_product_feature ON related_info_url (belonged_product_feature_id);
CREATE INDEX related_info_url__idx_related_info_url_page_sub_title ON related_info_url (page_sub_title_id);
CREATE INDEX related_info_url__idx_related_info_url_related_info_url_type ON related_info_url (related_info_url_type_id);
CREATE INDEX related_info_url__idx_related_info_url_url ON related_info_url (url);

CREATE TABLE site_gen_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  url_name TEXT NOT NULL,
  page_type INTEGER NOT NULL,
  last_mod_date TEXT,
  last_verified_date TEXT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT
);

CREATE TABLE store (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  store_name TEXT NOT NULL COLLATE NOCASE,
  store_desc TEXT,
  if_vegan_store INTEGER NOT NULL CHECK (if_vegan_store IN (0, 1)),
  store_url TEXT NOT NULL,
  location_country_id INTEGER NOT NULL,
  location_state_id INTEGER,
  location_city INTEGER,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  store_status INTEGER NOT NULL,
  contact_person_email TEXT,
  contact_person_linked_in TEXT,
  contact_person_name TEXT,
  contact_person_position INTEGER,
  contact_person_twitter TEXT,
  found_year TEXT,
  general_contact_email TEXT,
  store_format INTEGER NOT NULL,
  bought_by_company_id INTEGER,
  bought_year TEXT,
  public_stock_info TEXT,
  affiliate_program_info TEXT,
  sale_to_regions TEXT NOT NULL,
  notes TEXT,
  if_woman_owned INTEGER CHECK (if_woman_owned IN (0, 1)),
  store_amazon_url TEXT,
  if_include_wholesale INTEGER CHECK (if_include_wholesale IN (0, 1)),
  parent_company TEXT,
  belonged_org_cat_id INTEGER,
  page_url TEXT DEFAULT '',
  previous_names TEXT DEFAULT '',
  if_contacted INTEGER CHECK (if_contacted IN (0, 1)),
  company_social1 TEXT DEFAULT '',
  company_social2 TEXT DEFAULT '',
  company_social3 TEXT DEFAULT '',
  company_review_url1 TEXT DEFAULT '',
  company_review_url2 TEXT DEFAULT '',
  closed_year TEXT DEFAULT '',
  address TEXT DEFAULT '',
  parent_company_url TEXT DEFAULT '',
  company_job_url TEXT DEFAULT '',
  extra_field1 TEXT DEFAULT '',
  sort_order INTEGER NOT NULL,
  company_name_local TEXT,
  vegan_year TEXT DEFAULT '',
  vegan_end_year TEXT DEFAULT '',
  UNIQUE (store_name),
  FOREIGN KEY (belonged_org_cat_id) REFERENCES org_cat (id),
  FOREIGN KEY (bought_by_company_id) REFERENCES store (id),
  FOREIGN KEY (location_city) REFERENCES cities (id),
  FOREIGN KEY (location_country_id) REFERENCES countries (id),
  FOREIGN KEY (location_state_id) REFERENCES states (id)
);
CREATE INDEX store__idx_store_location_city ON store (location_city);
CREATE INDEX store__idx_store_location_country ON store (location_country_id);
CREATE INDEX store__idx_store_location_state ON store (location_state_id);
CREATE INDEX store__idx_store_bought_by_company ON store (bought_by_company_id);
CREATE INDEX store__idx_store_belonged_org_cat ON store (belonged_org_cat_id);

CREATE TABLE store_carry_brand (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  store_id INTEGER NOT NULL,
  brand_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  FOREIGN KEY (brand_id) REFERENCES brand (id),
  FOREIGN KEY (store_id) REFERENCES store (id) ON DELETE CASCADE
);
CREATE INDEX store_carry_brand__idx_store_carry_brand_brand ON store_carry_brand (brand_id);
CREATE INDEX store_carry_brand__idx_store_carry_brand_store ON store_carry_brand (store_id);

CREATE TABLE store_multi_url_and_short_name (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  short_name TEXT NOT NULL COLLATE NOCASE,
  url_domain TEXT NOT NULL COLLATE NOCASE,
  default_sort_order INTEGER,
  store_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  UNIQUE (short_name, url_domain, store_id),
  FOREIGN KEY (store_id) REFERENCES store (id)
);
CREATE INDEX store_multi_url_and_short_name__idx_store_multi_url_and_short_name_store ON store_multi_url_and_short_name (store_id);

CREATE TABLE store_carry_product (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  store_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  store_sell_url_order INTEGER,
  version INTEGER NOT NULL,
  last_modified_by TEXT,
  last_modified_date TEXT,
  created_by TEXT,
  created_date TEXT,
  store_sell_url TEXT NOT NULL COLLATE NOCASE,
  store_muliti_url_and_short_name_id INTEGER,
  UNIQUE (store_sell_url),
  UNIQUE (store_muliti_url_and_short_name_id, product_id),
  FOREIGN KEY (product_id) REFERENCES product (id),
  FOREIGN KEY (store_id) REFERENCES store (id),
  FOREIGN KEY (store_muliti_url_and_short_name_id) REFERENCES store_multi_url_and_short_name (id)
);
CREATE INDEX store_carry_product__idx_store_carry_product_product ON store_carry_product (product_id);
CREATE INDEX store_carry_product__idx_store_carry_product_store ON store_carry_product (store_id);
CREATE INDEX store_carry_product__idx_store_carry_product_store_muliti_url_and_short_name ON store_carry_product (store_muliti_url_and_short_name_id);

CREATE TABLE store_product_feature (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  store_id INTEGER NOT NULL,
  product_feature_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  notes TEXT,
  notes_url TEXT DEFAULT '',
  FOREIGN KEY (product_feature_id) REFERENCES product_feature (id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES store (id)
);
CREATE INDEX store_product_feature__idx_store_product_feature_store ON store_product_feature (store_id);
CREATE INDEX store_product_feature__idx_store_product_feature_product_feature ON store_product_feature (product_feature_id);

CREATE TABLE store_product_type (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  store_id INTEGER NOT NULL,
  product_type_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  notes TEXT,
  version INTEGER NOT NULL,
  created_by TEXT,
  created_date TEXT,
  last_modified_by TEXT,
  last_modified_date TEXT,
  notes_url TEXT DEFAULT '',
  service_cost_type INTEGER,
  UNIQUE (store_id, product_type_id),
  FOREIGN KEY (product_type_id) REFERENCES product_type (id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES store (id)
);
CREATE INDEX store_product_type__idx_store_product_type_store ON store_product_type (store_id);
CREATE INDEX store_product_type__idx_store_product_type_product_type ON store_product_type (product_type_id);
