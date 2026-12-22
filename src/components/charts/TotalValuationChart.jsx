import { useMemo } from "react";
import { ResponsiveBar } from "@nivo/bar";
import { useTranslation } from "react-i18next";
import { SCENARIOS } from "../../data/scenarios";
import { useFormatters } from "../../formatters";
import ChartTooltip from "./ChartTooltip";

export default function TotalValuationChart() {
  const { t } = useTranslation();
  const { formatEuro } = useFormatters();

  const data = useMemo(
    () =>
      SCENARIOS.map(({ label, colour, totalBenefit }) => ({
        scenario: t(label),
        value: totalBenefit,
        colour,
      })),
    [t],
  );

  return (
    <ResponsiveBar
      data={data}
      keys={["value"]}
      indexBy="scenario"
      margin={{ top: 20, right: 0, bottom: 40, left: 100 }}
      padding={0.6}
      colors={(bar) => bar.data.colour}
      enableGridX
      enableGridY
      enableLabel={false}
      axisBottom={{ tickSize: 0, tickPadding: 10, truncateTickAt: 20 }}
      axisLeft={{
        tickSize: 0,
        tickPadding: 0,
        legend: t("total_valuation_axis"),
        legendPosition: "middle",
        legendOffset: -80,
        format: formatEuro,
      }}
      tooltip={({ value, color }) => (
        <ChartTooltip color={color}>{formatEuro(value)}</ChartTooltip>
      )}
    />
  );
}
