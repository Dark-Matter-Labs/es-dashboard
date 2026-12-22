import { lazy, Suspense, useState } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { SCENARIOS } from "../data/scenarios";
import { useFormatters } from "../formatters";
import GroupedTable from "./GroupedTable";
import ScenarioSelect from "./ScenarioSelect";

const ScenarioMap = lazy(() => import("./maps/ScenarioMap"));
const BenefitSunburst = lazy(() => import("./charts/BenefitSunburst"));
const FunctionTotalsChart = lazy(() => import("./charts/FunctionTotalsChart"));

export default function ScenarioAnalysis() {
  const { t } = useTranslation();
  const { formatEuro } = useFormatters();
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);

  const scenario = SCENARIOS.find(({ id }) => id === scenarioId);
  const { totalBenefit, trees, canopyCover } = scenario;
  const text = `valuation.scenarios.${scenarioId}`;

  return (
    <>
      <h3 className="text-gray-800 pb-8">{t("scenario_analyse_title")}</h3>
      <div className="flex flex-col space-y-4 md:space-y-0 md:flex-row md:space-x-4 py-4">
        <div className="w-full md:w-1/3">
          <ScenarioSelect value={scenarioId} onChange={setScenarioId} />
          <div className="w-full mt-4 p-4 bg-gray-50 border rounded-lg ">
            <h2 className="medium-info-sm text-gray-600">{t("description")}</h2>
            <p className="book-intro-sm">{t(`${text}.description`)}</p>
          </div>
        </div>

        <div className="flex flex-col w-full md:w-2/3 space-y-4 md:space-y-0 md:flex-row md:space-x-4">
          <FactCard
            facts={[
              [t("location"), t("berlin")],
              [t("area"), "16.83 Ha"],
              [t("timeframe"), `10 ${t("years")}`],
            ]}
          />
          <FactCard
            facts={[
              [t("tree_number"), trees],
              [t("canopy_cover"), `${canopyCover} Ha`],
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <h3 className="text-gray-800 pb-8">{t(`${text}.title`)}</h3>
          <ValueCard
            label={t("total_es_sv")}
            value={formatEuro(totalBenefit)}
            positive={totalBenefit > 0}
          />
          {scenarioId === "baseline" && (
            <ValueCard
              className="mt-4"
              label={t("avg_val_per_tree")}
              value={formatEuro(totalBenefit / trees)}
              positive
            />
          )}
        </div>
        <div className="h-96">
          <Suspense fallback={null}>
            <ScenarioMap scenarioId={scenarioId} />
          </Suspense>
        </div>
      </div>

      <div className="sticky top-20 z-50">
        <ScenarioSelect value={scenarioId} onChange={setScenarioId} />
      </div>
      <div className="overflow-x-scroll sm:overflow-x-auto pt-4">
        <GroupedTable scenario={scenario} />
      </div>

      <ChartPanel
        title={t("visualisation_of_benefits")}
        caption={t("sunburst")}
      >
        <BenefitSunburst scenario={scenario} />
      </ChartPanel>
      <ChartPanel title={t("benefit_per_function")} caption={t("benefit_bar")}>
        <FunctionTotalsChart scenario={scenario} />
      </ChartPanel>
    </>
  );
}

function FactCard({ facts }) {
  return (
    <div className="w-full md:w-1/2 p-4 bg-gray-50 border rounded-lg">
      {facts.map(([label, value], index) => (
        <div key={label} className={index > 0 ? "pt-6" : undefined}>
          <h2 className="medium-info-sm text-gray-600">{label}</h2>
          <p className="text-gray-800 book-intro-sm">{value}</p>
        </div>
      ))}
    </div>
  );
}

FactCard.propTypes = {
  facts: PropTypes.arrayOf(PropTypes.array).isRequired,
};

function ValueCard({ label, value, positive, className = "" }) {
  return (
    <div
      className={`${positive ? "bg-green-100" : "bg-red-100"} p-6 rounded-lg ${className}`}
    >
      <h3 className="medium-intro-md text-gray-800">{label}</h3>
      <p
        className={`${positive ? "text-green-600" : "text-red-600"} text-2xl font-semibold`}
      >
        {value}
      </p>
    </div>
  );
}

ValueCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  positive: PropTypes.bool.isRequired,
  className: PropTypes.string,
};

function ChartPanel({ title, caption, children }) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg my-6">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <div className="w-full h-[60vh]">
        <Suspense fallback={null}>{children}</Suspense>
      </div>
      <p className="my-4 text-gray-800 book-intro-sm max-w-4xl">{caption}</p>
    </div>
  );
}

ChartPanel.propTypes = {
  title: PropTypes.string.isRequired,
  caption: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
