import assert from "node:assert/strict";
import { test } from "node:test";
import { fixtureSource } from "../data/source.ts";
import { cityContent, type CityData } from "../site/city.ts";

const vancouver = () => {
  const data = fixtureSource();
  return data.city(data.cities()[0]!)!;
};

test("BR-1: Vancouver counts match the approved sample (122, Eternal Abundance once)", () => {
  const c = cityContent(vancouver());
  assert.deepEqual(
    c.sections.map((s) => [s.nav, s.count]),
    [["Animals", 3], ["Veganism", 7], ["Eats", 62], ["Shops", 6], ["Products", 43], ["Services", 15], ["Health", 4], ["Events", 4]],
  );
  assert.equal(c.city.listings, 122);
  assert.equal(c.description, "122 vegan businesses and organizations in Vancouver, British Columbia, Canada.");
  assert.equal(c.title, "Vegan places in Vancouver");
});

test("BR-1: a business with a company page and a store page counts once in the city total", () => {
  const data: CityData = {
    place: { country: { name: "Canada", listings: 1 }, state: { name: "British Columbia", listings: 1 }, city: { name: "Vancouver" } },
    rows: [
      { section: "eats", type: "Vegan cafe, tea, and juice bar", kind: "org", slug: "eternal-abundance", name: "Eternal Abundance" },
      { section: "shops", type: "Vegan grocery stores", kind: "store", slug: "eternal-abundance", name: "Eternal Abundance" },
    ],
    events: [],
  };
  const c = cityContent(data);
  assert.equal(c.city.listings, 1);
  assert.deepEqual(c.sections.map((s) => s.count), [1, 1]);
});

test("sections keep the site's order and a city shows only the sections it has", () => {
  const data: CityData = {
    place: { country: { name: "Canada", listings: 1 }, state: { name: "Alberta", listings: 1 }, city: { name: "Calgary" } },
    rows: [
      { section: "health", type: "Health coaching", kind: "org", slug: "a", name: "A" },
      { section: "animals", type: "Animal care service", kind: "org", slug: "b", name: "B" },
    ],
    events: [],
  };
  const c = cityContent(data);
  assert.deepEqual(c.sections.map((s) => s.key), ["animals", "health"]);
  assert.equal(c.path, "/world/canada/alberta/calgary");
});

test("listings stay in data order within a type, types in order of first appearance", () => {
  const c = cityContent(vancouver());
  const products = c.sections.find((s) => s.key === "products");
  assert.ok(products?.kind === "types");
  const condiments = products.types.find((t) => t.type === "Condiments")!;
  assert.deepEqual(condiments.listings.map((l) => l.name), ["Cofu", "Ms Lee’s Natural Foods", "Habibi's"]);
  assert.equal(condiments.listings[0]!.path, "/orgs/cofu-pressed-sushi");
});
