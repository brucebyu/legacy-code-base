/**
 * City page content: data rows in, everything the city template shows out. No HTML, no database.
 * The rules the Jmix build kept in SQL strings and category IDs are written here as data.
 */
import { page } from "./address.ts";

/**
 * The sections of a city page, in page order (owner's rule: Animals, then Veganism first).
 * In the Jmix build these were category IDs in PublicService.getAllServicesByCity
 * (636 animals, 649 veganism, 637/656/660 eats, 647 shops, 648 health …).
 */
export const CITY_SECTIONS = [
  { key: "animals", nav: "Animals", title: "Animal services" },
  { key: "veganism", nav: "Veganism", title: "Vegan services" },
  { key: "eats", nav: "Eats", title: "Vegan bakeries, restaurants, cafes, delivery, catering, training" },
  { key: "shops", nav: "Shops", title: "Vegan shops and stores" },
  { key: "products", nav: "Products", title: "Local vegan product brands" },
  { key: "services", nav: "Services", title: "Vegan business and professional services" },
  { key: "health", nav: "Health", title: "Vegan health services" },
  { key: "events", nav: "Events", title: "Vegan conferences, events, expo, and festivals" },
] as const;

export type SectionKey = (typeof CITY_SECTIONS)[number]["key"];

/** One listing under one type in one section, in display order (D1 will return them by sort order). */
export interface CityRow {
  section: Exclude<SectionKey, "events">;
  type: string;
  kind: "org" | "store";
  slug: string;
  name: string;
}

export interface CityEvent {
  slug: string;
  name: string;
  fullyVegan: boolean;
  month: string;
  duration: string;
  fee: string;
  since: string;
}

export interface CityData {
  place: {
    country: { name: string; listings: number };
    state: { name: string; listings: number };
    city: { name: string };
  };
  rows: CityRow[];
  events: CityEvent[];
}

export interface Listing { name: string; path: string }

export type CitySection =
  | { key: SectionKey; nav: string; title: string; count: number; kind: "types"; types: { type: string; listings: Listing[] }[] }
  | { key: "events"; nav: string; title: string; count: number; kind: "events"; events: (CityEvent & { path: string })[] };

export interface CityContent {
  path: string;
  title: string;
  description: string;
  country: { name: string; listings: number; path: string };
  state: { name: string; listings: number; path: string };
  city: { name: string; listings: number; path: string };
  sections: CitySection[];
}

export function cityContent(data: CityData): CityContent {
  const { country, state, city } = data.place;
  const listingPath = (kind: "org" | "store", s: string) => (kind === "org" ? page.org(s) : page.store(s));

  const sections: CitySection[] = [];
  for (const def of CITY_SECTIONS) {
    if (def.key === "events") {
      if (data.events.length === 0) continue;
      sections.push({
        ...def,
        kind: "events",
        count: distinct(data.events.map((e) => e.slug)),
        events: data.events.map((e) => ({ ...e, path: page.org(e.slug) })),
      });
      continue;
    }
    const rows = data.rows.filter((r) => r.section === def.key);
    if (rows.length === 0) continue; // a city shows only the sections it has
    const types = new Map<string, Listing[]>();
    for (const r of rows) {
      const list = types.get(r.type) ?? [];
      list.push({ name: r.name, path: listingPath(r.kind, r.slug) });
      types.set(r.type, list);
    }
    sections.push({
      ...def,
      kind: "types",
      count: distinct(rows.map((r) => r.slug)),
      types: [...types].map(([type, listings]) => ({ type, listings })),
    });
  }

  // Business rule BR-1 (Docs/REQUIREMENTS.md, confirmed 2026-12-17): a business counts once in
  // the city total, even when it has both a company page and a store page under the same name
  // (Eternal Abundance: café and grocery store). Gives the approved sample's 122.
  const listings = distinct([...data.rows.map((r) => r.slug), ...data.events.map((e) => e.slug)]);
  const path = page.city(country.name, state.name, city.name);

  return {
    path,
    title: `Vegan places in ${city.name}`,
    description: `${listings} vegan businesses and organizations in ${city.name}, ${state.name}, ${country.name}.`,
    country: { ...country, path: page.country(country.name) },
    state: { ...state, path: page.state(country.name, state.name) },
    city: { name: city.name, listings, path },
    sections,
  };
}

const distinct = (values: string[]) => new Set(values).size;
