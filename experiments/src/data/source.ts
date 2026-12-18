/**
 * Where page data comes from. Today: a JSON file taken from the approved sample.
 * Later: D1 (SELECT queries over the API in GitHub Actions, a local copy on the PC).
 * Templates never see which one it is.
 */
import { readFileSync } from "node:fs";
import { slug } from "../site/address.ts";
import type { CityData } from "../site/city.ts";

export interface SiteData {
  directory: { food: number; lifestyle: number; services: number };
}

export interface CityParams { country: string; state: string; city: string }

export interface DataSource {
  site(): SiteData;
  /** Every city that gets a page, as address parts. */
  cities(): CityParams[];
  city(params: CityParams): CityData | undefined;
}

interface Fixture extends CityData { site: SiteData }

export function fixtureSource(file = new URL("./vancouver.json", import.meta.url)): DataSource {
  const data = JSON.parse(readFileSync(file, "utf8")) as Fixture;
  const { country, state, city } = data.place;
  const params: CityParams = { country: slug(country.name), state: slug(state.name), city: slug(city.name) };
  return {
    site: () => data.site,
    cities: () => [params],
    city: (p) => (p.country === params.country && p.state === params.state && p.city === params.city ? data : undefined),
  };
}
