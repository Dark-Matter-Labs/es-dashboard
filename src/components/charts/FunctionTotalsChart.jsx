import { useMemo } from "react";
import PropTypes from "prop-types";
import { ResponsiveBar } from "@nivo/bar";
import { useTranslation } from "react-i18next";
import { buildFunctionTotals } from "../../data/buildScenario";
import { useFormatters } from "../../formatters";
import ChartTooltip from "./ChartTooltip";

export default function FunctionTotalsChart({ scenario }) {
  const { t } = useTranslation();
  const { formatEuro } = useFormatters();
  const data = useMemo(() => buildFunctionTotals(scenario, t), [scenario, t]);

  return (
    <ResponsiveBar
      data={data}
      keys={["value"]}
      indexBy="benefit"
      margin={{ top: 20, right: 0, bottom: 40, left: 100 }}
      padding={0.4}
      colors="#2a7ef0"
      enableGridX
      enableGridY
      enableLabel={false}
      axisBottom={{ tickSize: 0, tickPadding: 15, truncateTickAt: 24 }}
      axisLeft={{
        tickSize: 0,
        tickPadding: 0,
        legend: t("total_axis"),
        legendPosition: "middle",
        legendOffset: -70,
        format: formatEuro,
      }}
      tooltip={({ indexValue, value, color }) => (
        <ChartTooltip color={color}>
          {indexValue}: {formatEuro(value)}
        </ChartTooltip>
      )}
    />
  );
}

FunctionTotalsChart.propTypes = {
  scenario: PropTypes.object.isRequired,
};
