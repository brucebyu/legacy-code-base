import assert from "node:assert/strict";
import { test } from "node:test";
import { href } from "../../src/site/address.ts";

test("href keeps a path's own ?query and #anchor, in both link styles", () => {
  assert.equal(href("/posts/a", "/search?q=world", "site"), "/search?q=world");
  assert.equal(href("/posts/a", "/search?q=world", "folder"), "../search.html?q=world");
  assert.equal(href("/posts/a", "/posts/b#notes", "folder"), "../posts/b.html#notes");
  assert.equal(href("/posts/a", "/", "folder", "top"), "../index.html#top");
});
