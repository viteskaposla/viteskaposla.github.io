"use strict";
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const html = readFileSync(path.join(__dirname, "../preview/cjenik.html"), "utf8");
const logic = html.match(/<script id="cjenik-logic">([\s\S]*?)<\/script>/)[1];
const Cjenik = vm.runInNewContext(logic + "\nCjenik;", { Intl, Date });
const now = new Date("2026-12-28T12:00:00Z");
const item = { name: "Testna usluga — po terminu", price: 99.5, specialSale: false, basePrice: 99.5 };
const version = (id, validFrom, extra = {}) => ({ id, validFrom, items: [{ ...item }], ...extra });
const catalog = versions => Cjenik.catalog({ versions }, now);

test("empty catalog publishes neither prices nor fabricated history", () => {
  const result = catalog([]);
  assert.equal(result.current, null);
  assert.equal(result.archives.length, 0);
});

test("current version remains current even when first introduced years ago", () => {
  const result = catalog([version("v1", "2024-01-01T00:00:00+01:00")]);
  assert.equal(result.current.id, "v1");
  assert.equal(result.archives.length, 0);
});

test("archives an old list recently replaced; sorts versions newest first", () => {
  const result = catalog([
    version("v3", "2026-12-26T00:00:00+01:00"),
    version("v1", "2024-01-01T00:00:00+01:00"),
    version("v2", "2026-12-10T00:00:00+01:00")
  ]);
  assert.equal(result.current.id, "v3");
  assert.equal(result.archives.map(v => v.id).join(","), "v2,v1");
  assert.equal(result.archives[1].replacedAt, Date.parse("2026-12-10T00:00:00+01:00"));
});

test("a list disappears exactly 30 days after replacement", () => {
  const versions = [version("old", "2026-10-01T00:00:00Z"), version("new", "2026-11-28T12:00:00Z")];
  assert.equal(catalog(versions).archives.length, 0);
  assert.equal(Cjenik.catalog({ versions }, new Date(now.getTime() - 1)).archives.length, 1);
});

test("future versions neither become current nor prematurely archive the current list", () => {
  const result = catalog([
    version("current", "2026-12-01T00:00:00+01:00"),
    version("future", "2027-01-01T00:00:00+01:00")
  ]);
  assert.equal(result.current.id, "current");
  assert.equal(result.archives.length, 0);
  assert.equal(catalog([version("future", "2027-01-01T00:00:00+01:00")]).current, null);
});

test("a Zagreb midnight activation works independently of visitor timezone", () => {
  const versions = [version("first", "2026-12-01T00:00:00+01:00"), version("next", "2026-12-29T00:00:00+01:00")];
  assert.equal(Cjenik.catalog({ versions }, new Date("2026-12-28T22:59:59Z")).current.id, "first");
  assert.equal(Cjenik.catalog({ versions }, new Date("2026-12-28T23:00:00Z")).current.id, "next");
});

test("multiple revisions on one day have distinct selections", () => {
  const result = catalog([version("morning", "2026-12-28T09:00:00+01:00"), version("noon", "2026-12-28T12:00:00+01:00")]);
  assert.equal(result.current.id, "noon");
  assert.equal(result.archives[0].id, "morning");
});

test("validates publication data without converting missing prices into zero", () => {
  const base = version("v1", "2026-12-01T00:00:00Z");
  for (const bad of [undefined, -1, NaN, Infinity, "123.45"]) {
    assert.throws(() => catalog([{ ...base, items: [{ ...item, price: bad }] }]));
  }
  assert.throws(() => catalog([{ ...base, items: [{ ...item, specialSale: "NE" }] }]));
  assert.throws(() => catalog([{ ...base, items: [{ ...item, basePrice: null }] }]));
  assert.equal(catalog([{ ...base, items: [{ ...item, price: 0 }] }]).current.items[0].price, 0);
});

test("rejects ambiguous IDs, duplicate dates and impossible dates", () => {
  assert.throws(() => catalog([version(undefined, "2026-12-01T00:00:00Z")]));
  assert.throws(() => catalog([version("same", "2026-12-01T00:00:00Z"), version("same", "2026-12-02T00:00:00Z")]));
  assert.throws(() => catalog([version("v1", "2026-12-01T00:00:00Z"), version("v2", "2026-12-01T00:00:00Z")]));
  assert.throws(() => catalog([version("v1", "2026-02-30T00:00:00Z")]));
  assert.throws(() => catalog([version("v1", "2026-12-01T00:00:00")]));
});

test("supports local document-only lists and stable current download aliases", () => {
  const result = Cjenik.catalog({
    currentFiles: { csv: "cjenici/aktualni.csv" },
    versions: [version("v1", "2026-12-01T00:00:00Z", { items: [], files: { pdf: "cjenik.pdf", csv: "./cjenici/2026-12-01-v1.csv" } })]
  }, now);
  assert.equal(result.current.files.pdf, "cjenik.pdf");
  assert.equal(result.currentFiles.csv, "cjenici/aktualni.csv");
  assert.throws(() => catalog([version("v1", "2026-12-01T00:00:00Z", { items: [] })]));
});

test("rejects external or executable links and path traversal", () => {
  for (const pdf of ["javascript:alert(1)", "https://example.com/cjenik.pdf", "//example.com/cjenik.pdf", "../cjenik.pdf", "cjenici/../cjenik.pdf", "cjenik.csv"]) {
    assert.throws(() => catalog([version("v1", "2026-12-01T00:00:00Z", { files: { pdf } })]));
  }
});

test("the published page starts empty and has no tracking, storage or external assets", () => {
  const data = JSON.parse(html.match(/<script id="cjenik-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(data.versions.length, 0);
  assert.doesNotMatch(html, /document\.cookie|localStorage|sessionStorage|indexedDB|https?:\/\/|<iframe\b|<script\b[^>]*\bsrc=/);
});
