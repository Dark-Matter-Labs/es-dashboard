import { BENEFIT_GROUPS, POLLUTANT_COUNT, ROW_LABELS } from "./scenarios.js";

const label = (t, section, key) => t(`valuation.${section}.${key}`);

/** Rows for the detail table: one entry per benefit group. */
export function buildBenefits(scenario, t) {
  return BENEFIT_GROUPS.map((group) => ({
    id: group.id,
    colour: group.colour,
    label: label(t, "groups", group.id),
    total: scenario.groupTotals[group.id],
    rows: group.functions.flatMap((fn) =>
      fn.rows.map((rowId) => {
        const row = { ...ROW_LABELS[rowId], ...scenario.rows[rowId] };
        return {
          id: rowId,
          functionLabel: label(t, "functions", fn.id),
          tool: label(t, "tools", row.tool),
          unit: label(t, "units", row.unit),
          amount: row.amount,
          perYear: row.perYear,
        };
      }),
    ),
  }));
}

/** Group > function > benefit hierarchy. Losses are drawn by magnitude. */
export function buildSunburst(scenario, t) {
  return {
    name: scenario.id,
    children: BENEFIT_GROUPS.map((group) => ({
      name: label(t, "groups", group.id),
      color: group.colour,
      children: group.functions.map((fn) => ({
        name: label(t, "functions", fn.id),
        children: fn.rows.map((rowId) => {
          const { tool, pollutant } = ROW_LABELS[rowId];
          const { perYear, chartPerYear = perYear } = scenario.rows[rowId];
          const name = label(t, "tools", tool);
          return {
            name: pollutant ? `${name} - ${pollutant}` : name,
            value: Math.abs(chartPerYear),
          };
        }),
      })),
    })),
  };
}

/** Yearly value per tree function for one scenario. */
export function buildFunctionTotals(scenario, t) {
  return Object.entries(scenario.functionTotals).map(([id, value]) => ({
    benefit: label(t, "function_totals", id),
    value: id === "airQuality" ? value * POLLUTANT_COUNT : value,
  }));
}
