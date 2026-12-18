import assert from "node:assert/strict";
import { test } from "node:test";
import { emojiFromCodePoints, keepTranslations, placesToKeep, type PlaceRows } from "../../database-migrations/src/places.ts";

// Two countries; Canada has two provinces, France one region. Cities in each.
const ROWS: PlaceRows = {
  countries: [{ id: 39 }, { id: 75 }],
  states: [
    { id: 875, country_id: 39 }, // British Columbia
    { id: 866, country_id: 39 }, // Ontario
    { id: 4796, country_id: 75 }, // Île-de-France
  ],
  cities: [
    { id: 17145, state_id: 875, country_id: 39, SORT_ORDER: 100 }, // Vancouver, own sort order
    { id: 17000, state_id: 875, country_id: 39, SORT_ORDER: 1000 }, // Burnaby, used
    { id: 17999, state_id: 875, country_id: 39, SORT_ORDER: 1000 }, // unused
    { id: 16000, state_id: 866, country_id: 39, SORT_ORDER: 1000 }, // Toronto, unused
    { id: 44000, state_id: 4796, country_id: 75, SORT_ORDER: 1000 }, // Paris, unused
  ],
};

test("PL-1: every country is kept", () => {
  const kept = placesToKeep(ROWS, { countries: [39], states: [875], cities: [17000] });
  assert.deepEqual([...kept.countries].sort(), [39, 75]);
});

test("PL-1: a city is kept only if a record uses it or it has its own sort order", () => {
  const kept = placesToKeep(ROWS, { countries: [39], states: [875], cities: [17000] });
  assert.deepEqual([...kept.cities].sort(), [17000, 17145]);
});

test("PL-1: every state of a country in use is kept; states of other countries are not", () => {
  const kept = placesToKeep(ROWS, { countries: [39], states: [875], cities: [17000] });
  assert.deepEqual([...kept.states].sort(), [866, 875]);
});

test("PL-1: what a kept city points at is kept, even when no record names that country", () => {
  const rows: PlaceRows = { ...ROWS, cities: [...ROWS.cities, { id: 44001, state_id: 4796, country_id: 75, SORT_ORDER: 50 }] };
  const kept = placesToKeep(rows, { countries: [], states: [], cities: [] });
  assert.ok(kept.cities.has(44001));
  assert.ok(kept.states.has(4796), "the city's region");
});

test("keepTranslations keeps the Chinese and Spanish names only", () => {
  const all = JSON.stringify({ kr: "캐나다", "pt-BR": "Canadá", es: "Canadá", fr: "Canada", cn: "加拿大", ja: "カナダ" });
  assert.equal(keepTranslations(all), '{"cn":"加拿大","es":"Canadá"}');
});

test("keepTranslations returns null when there is nothing to keep", () => {
  assert.equal(keepTranslations(null), null);
  assert.equal(keepTranslations(""), null);
  assert.equal(keepTranslations('{"fr":"Canada","es":""}'), null);
});

test("emojiFromCodePoints rebuilds a flag from its code points", () => {
  assert.equal(emojiFromCodePoints("U+1F1E8 U+1F1E6"), "🇨🇦");
  assert.equal(emojiFromCodePoints(null), null);
  assert.throws(() => emojiFromCodePoints("1F1E8"), /Not a code point/);
});
