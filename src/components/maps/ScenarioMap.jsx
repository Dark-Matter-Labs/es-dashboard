import PropTypes from "prop-types";
import { Layer, Source } from "react-map-gl";
import { canopyByScenario, tramByScenario } from "../../data/geodata";
import BaseMap from "./BaseMap";

const EXISTING_CANOPY = "#4F7942";
const LOST_CANOPY = "#e81728";

const TRAM_LAYER = {
  id: "tram-route",
  type: "line",
  paint: { "line-color": "#FF0000", "line-width": 4, "line-opacity": 0.3 },
  layout: { "line-join": "round", "line-cap": "round" },
};

export default function ScenarioMap({ scenarioId }) {
  const canopyColour =
    scenarioId === "baseline" ? EXISTING_CANOPY : LOST_CANOPY;

  return (
    <BaseMap longitude={13.3} zoom={14}>
      <Source type="geojson" data={canopyByScenario[scenarioId]}>
        <Layer id="canopy" type="fill" paint={{ "fill-color": canopyColour }} />
      </Source>
      <Source type="geojson" data={tramByScenario[scenarioId]}>
        <Layer {...TRAM_LAYER} />
      </Source>
    </BaseMap>
  );
}

ScenarioMap.propTypes = {
  scenarioId: PropTypes.string.isRequired,
};
