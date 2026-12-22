import { useMemo } from "react";
import { ResponsiveBar } from "@nivo/bar";
import { useTranslation } from "react-i18next";
import { SCENARIOS } from "../../data/scenarios";
import { useFormatters } from "../../formatters";
import ChartTooltip from "./ChartTooltip";

// Stacking order, from the axis outwards.
const FUNCTIONS = [
  "rainwater",
  "shelter",
  "heatIsland",
  "carbon",
  "exercise",
  "mentalHealth",
  "airQuality",
];

const LEGENDS = [
  {
    dataFrom: "keys",
    anchor: "bottom",
    direction: "column",
    translateX: 200,
    translateY: -30,
    itemsSpacing: 2,
    itemWidth: 100,
    itemHeight: 20,
    symbolSize: 20,
  },
];

export default function StackedBenefitsChart() {
  const { t, i18n } = useTranslation();
  const { formatEuro } = useFormatters();

  const { data, keys } = useMemo(() => {
    const functionLabel = (fn) => t(`valuation.function_stack.${fn}`);
    return {
      keys: FUNCTIONS.map(functionLabel),
      // Horizontal bars are drawn bottom to top, so the baseline goes last.
      data: SCENARIOS.map(({ label, functionTotals }) => ({
        scenario: t(label),
        ...Object.fromEntries(
          FUNCTIONS.map((fn) => [functionLabel(fn), functionTotals[fn]]),
        ),
      })).reverse(),
    };
  }, [t]);

  return (
    <ResponsiveBar
      data={data}
      keys={keys}
      indexBy="scenario"
      margin={{
        top: 50,
        right: 130,
        bottom: 50,
        left: i18n.language === "de" ? 180 : 140,
      }}
      padding={0.3}
      layout="horizontal"
      colors={{ scheme: "tableau10" }}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        legend: t("per_year_axis"),
        legendPosition: "middle",
        legendOffset: 32,
        format: formatEuro,
      }}
      enableLabel={false}
      legends={LEGENDS}
      role="application"
      tooltip={({ id, value, color }) => (
        <ChartTooltip color={color}>
          {id}: {formatEuro(value)}
        </ChartTooltip>
      )}
    />
  );
}
