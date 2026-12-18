import assert from "node:assert/strict";
import { test } from "node:test";
import { ApiError } from "../../admin/src/api/errors.ts";
import { pageInfo, type Fetcher } from "../../admin/src/api/page-info.ts";

const page = (html: string, status = 200): Fetcher => async () => new Response(html, { status });

test("reads the title and social links of a public page", async () => {
  const info = await pageInfo("https://folke.ca", page('<title>Folke</title><a href="https://instagram.com/folke">ig</a>'));
  assert.deepEqual(info, { title: "Folke", socials: ["https://instagram.com/folke"] });
});

test("refuses addresses that aren't public web pages, without fetching", async () => {
  let fetched = false;
  const spy: Fetcher = async () => ((fetched = true), new Response(""));
  for (const url of ["http://localhost:8787/api/me", "http://127.0.0.1/", "http://192.168.1.74/", "http://10.0.0.1/", "file:///etc/passwd", "ftp://x.org", "nonsense", 42]) {
    await assert.rejects(pageInfo(url, spy), (e: unknown) => e instanceof ApiError && e.status === 400, String(url));
  }
  assert.equal(fetched, false);
});

test("a page that fails or can't be reached is a clear error", async () => {
  await assert.rejects(pageInfo("https://x.org", page("", 404)), /answered 404/);
  await assert.rejects(pageInfo("https://x.org", async () => { throw new Error("dns"); }), /Couldn't reach/);
});
