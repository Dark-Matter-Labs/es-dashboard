// "no-inline" keeps small files as real URLs, which Mapbox loads in its worker.
import baselineCanopy from "./scenario_a_canopy.geojson?url&no-inline";
import optimisticCanopy from "./scenario_b_canopy.geojson?url&no-inline";
import realisticCanopy from "./scenario_c_canopy.geojson?url&no-inline";
import alternativeCanopy from "./alternative_canopy_loss.geojson?url&no-inline";
import tramRoute from "./tram_route.geojson?url&no-inline";
import alternativeTramRoute from "./alternative_tram_route.geojson?url&no-inline";
import combinedCanopy from "./scenario_all_canopy.geojson?url&no-inline";
import baselinePoints from "./scenario_a_points.geojson?url&no-inline";
import optimisticPoints from "./scenario_b_points.geojson?url&no-inline";
import realisticPoints from "./scenario_c_points.geojson?url&no-inline";

export { combinedCanopy, baselinePoints, optimisticPoints, realisticPoints };

export const canopyByScenario = {
  baseline: baselineCanopy,
  optimistic: optimisticCanopy,
  realistic: realisticCanopy,
  alternative: alternativeCanopy,
};

export const tramByScenario = {
  baseline: tramRoute,
  optimistic: tramRoute,
  realistic: tramRoute,
  alternative: alternativeTramRoute,
};
