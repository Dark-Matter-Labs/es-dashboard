import { useMemo } from "react";
import PropTypes from "prop-types";
import { ResponsiveSunburst } from "@nivo/sunburst";
import { useTranslation } from "react-i18next";
import { buildSunburst } from "../../data/buildScenario";

export default function BenefitSunburst({ scenario }) {
  const { t } = useTranslation();
  const data = useMemo(() => buildSunburst(scenario, t), [scenario, t]);

  return (
    <ResponsiveSunburst
      data={data}
      margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
      id="name"
      value="value"
      cornerRadius={6}
      borderWidth={2}
      borderColor="#ffffff"
      colors={(node) => node.data.color}
      childColor={{ from: "color", modifiers: [["brighter", 0.1]] }}
      enableArcLabels
      arcLabelsSkipAngle={10}
      arcLabelsTextColor={{ from: "color", modifiers: [["brighter", 30]] }}
    />
  );
}

BenefitSunburst.propTypes = {
  scenario: PropTypes.object.isRequired,
};
