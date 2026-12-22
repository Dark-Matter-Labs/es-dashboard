import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Layer, Source } from "react-map-gl";
import {
  baselinePoints,
  canopyByScenario,
  combinedCanopy,
  optimisticPoints,
  realisticPoints,
} from "../../data/geodata";
import { SCENARIOS } from "../../data/scenarios";
import BaseMap from "./BaseMap";

const COLOURS = Object.fromEntries(
  SCENARIOS.map(({ id, colour }) => [id, colour]),
);

const points = (colour) => ({
  type: "circle",
  paint: {
    "circle-radius": 3,
    "circle-color": colour,
    "circle-opacity": 0.9,
  },
});

// Drawn in this order, so later layers sit on top.
const LAYERS = [
  {
    id: "alternative-canopy",
    scenario: "alternative",
    data: canopyByScenario.alternative,
    style: { type: "fill", paint: { "fill-color": COLOURS.alternative } },
  },
  {
    id: "baseline-canopy",
    scenario: "baseline",
    data: combinedCanopy,
    style: {
      type: "fill",
      paint: { "fill-color": COLOURS.baseline, "fill-opacity": 0.6 },
    },
  },
  {
    id: "baseline-points",
    scenario: "baseline",
    data: baselinePoints,
    style: points(COLOURS.baseline),
  },
  {
    id: "realistic-points",
    scenario: "realistic",
    data: realisticPoints,
    style: points(COLOURS.realistic),
  },
  {
    id: "optimistic-points",
    scenario: "optimistic",
    data: optimisticPoints,
    style: points(COLOURS.optimistic),
  },
];

const LEGEND_ROWS = [SCENARIOS.slice(0, 2), SCENARIOS.slice(2)];

export default function ComparisonMap() {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState({});

  const toggle = (id) =>
    setHidden((current) => ({ ...current, [id]: !current[id] }));

  return (
    <BaseMap longitude={13.3051} zoom={14.5}>
      {LAYERS.map(({ id, scenario, data, style }) => (
        <Source key={id} type="geojson" data={data}>
          <Layer
            id={id}
            {...style}
            layout={{ visibility: hidden[scenario] ? "none" : "visible" }}
          />
        </Source>
      ))}

      <div className="control-panel">
        <p>{t("map_legend")}</p>
        {LEGEND_ROWS.map((row) => (
          <div
            key={row[0].id}
            className="flex items-center gap-2 justify-start"
          >
            {row.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={!hidden[id]}
                onClick={() => toggle(id)}
                className="flex items-center gap-2 text-left"
              >
                <span
                  className="block h-5 w-5 my-2 border shrink-0"
                  style={{
                    borderColor: COLOURS[id],
                    background: hidden[id] ? "transparent" : COLOURS[id],
                  }}
                />
                {t(label)}
              </button>
            ))}
          </div>
        ))}
      </div>
    </BaseMap>
  );
}
