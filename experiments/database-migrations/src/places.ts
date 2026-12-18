/**
 * Business rules for the place tables (countries, states, cities). The dump carries the whole
 * world (150,398 cities, 5,077 states); the site uses a small part of it. Pure functions only.
 */

/** Languages kept in `translations`: Chinese ("cn" in the source data) and Spanish. */
export const TRANSLATION_LANGUAGES = ["cn", "es"] as const;

/** A city's or state's sort order when nobody has set one (the dump's default). */
export const DEFAULT_SORT_ORDER = 1000;

export interface PlaceUse {
  /** IDs that companies, stores and orgs point at. */
  countries: Iterable<number>;
  states: Iterable<number>;
  cities: Iterable<number>;
}

export interface PlaceRows {
  countries: { id: number }[];
  states: { id: number; country_id: number }[];
  cities: { id: number; state_id: number; country_id: number; SORT_ORDER: number }[];
}

export interface KeptPlaces {
  countries: Set<number>;
  states: Set<number>;
  cities: Set<number>;
}

/**
 * PL-1 (which places to keep):
 * - every country (250 rows: the world page lists them);
 * - every state or province of a country that a record uses, so a new business there can pick its state;
 * - a city only if a record uses it, or someone gave it its own sort order.
 * Anything a kept row points at is kept too, so no reference is ever left dangling.
 */
export function placesToKeep(rows: PlaceRows, used: PlaceUse): KeptPlaces {
  const usedCities = new Set(used.cities);
  const cities = new Set(
    rows.cities.filter((c) => usedCities.has(c.id) || c.SORT_ORDER !== DEFAULT_SORT_ORDER).map((c) => c.id),
  );

  const countriesInUse = new Set(used.countries);
  const statesNeeded = new Set(used.states);
  for (const c of rows.cities) {
    if (cities.has(c.id)) {
      statesNeeded.add(c.state_id);
      countriesInUse.add(c.country_id);
    }
  }
  for (const s of rows.states) if (statesNeeded.has(s.id)) countriesInUse.add(s.country_id);

  const states = new Set(rows.states.filter((s) => statesNeeded.has(s.id) || countriesInUse.has(s.country_id)).map((s) => s.id));
  const countries = new Set(rows.countries.map((c) => c.id));
  return { countries, states, cities };
}

/** Keeps only the Chinese and Spanish names of a `translations` JSON object; null if none is left. */
export function keepTranslations(json: string | null): string | null {
  if (json === null || json.trim() === "") return null;
  const all = JSON.parse(json) as Record<string, unknown>;
  const kept = Object.fromEntries(TRANSLATION_LANGUAGES.filter((k) => typeof all[k] === "string" && all[k] !== "").map((k) => [k, all[k]]));
  return Object.keys(kept).length ? JSON.stringify(kept) : null;
}

/**
 * The flag emoji from its code points ("U+1F1E8 U+1F1E6" -> 🇨🇦). The dump's `emoji` column
 * was written through a 3-byte character set and holds "??" for every flag, so it is rebuilt.
 */
export function emojiFromCodePoints(codes: string | null): string | null {
  if (!codes) return null;
  const points = codes.trim().split(/\s+/).map((p) => {
    const m = /^U\+([0-9A-F]{4,6})$/i.exec(p);
    if (!m) throw new Error(`Not a code point: ${p}`);
    return parseInt(m[1]!, 16);
  });
  return String.fromCodePoint(...points);
}
