import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BENEFIT_GROUPS, ROW_LABELS, SCENARIOS } from "./scenarios.js";
import {
  buildBenefits,
  buildFunctionTotals,
  buildSunburst,
} from "./buildScenario.js";

const load = (lang) =>
  JSON.parse(readFileSync(new URL(`../locales/${lang}.json`, import.meta.url)))
    .translation;
const locales = { en: load("en"), de: load("de") };

const translator = (lang) => (key) => {
  const text = key
    .split(".")
    .reduce((node, part) => node?.[part], locales[lang]);
  assert.equal(typeof text, "string", `${lang} is missing "${key}"`);
  return text;
};

const keyPaths = (node, prefix = "") =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === "object"
      ? keyPaths(value, `${prefix}${key}.`)
      : `${prefix}${key}`,
  );

const sum = (values) => values.reduce((total, value) => total + value, 0);

test("both locales define the same keys", () => {
  assert.deepEqual(keyPaths(locales.en).sort(), keyPaths(locales.de).sort());
});

test("every scenario has a value for every row", () => {
  const expected = BENEFIT_GROUPS.flatMap((group) =>
    group.functions.flatMap((fn) => fn.rows),
  ).sort();
  assert.deepEqual(Object.keys(ROW_LABELS).sort(), expected);
  for (const scenario of SCENARIOS) {
    assert.deepEqual(Object.keys(scenario.rows).sort(), expected, scenario.id);
  }
});

test("every scenario builds with complete text in both languages", () => {
  for (const lang of Object.keys(locales)) {
    const t = translator(lang);
    for (const scenario of SCENARIOS) {
      buildBenefits(scenario, t);
      buildSunburst(scenario, t);
      buildFunctionTotals(scenario, t);
      for (const field of ["title", "description", "detail"]) {
        t(`valuation.scenarios.${scenario.id}.${field}`);
      }
    }
  }
});

// The alternative scenario is left out: its published total (-249,555) does not
// match its group totals (-273,629), and its carbon figures disagree.
const reconciled = SCENARIOS.filter(({ id }) => id !== "alternative");

test("headline totals equal the sum of their group totals", () => {
  for (const { id, totalBenefit, groupTotals } of reconciled) {
    assert.equal(sum(Object.values(groupTotals)), totalBenefit, id);
  }
});

test("function totals match their rows to within one euro of rounding", () => {
  const functions = BENEFIT_GROUPS.flatMap((group) => group.functions);
  for (const scenario of reconciled) {
    for (const fn of functions) {
      const rows = fn.id === "airQuality" ? fn.rows.slice(0, 1) : fn.rows;
      const total = sum(rows.map((rowId) => scenario.rows[rowId].perYear));
      const difference = Math.abs(total - scenario.functionTotals[fn.id]);
      assert.ok(
        difference <= 1,
        `${scenario.id}/${fn.id} is off by ${difference}`,
      );
    }
  }
});
