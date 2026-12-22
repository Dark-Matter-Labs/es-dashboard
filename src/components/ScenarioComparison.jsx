import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import ComparisonTable from "./ComparisonTable";

const TotalValuationChart = lazy(() => import("./charts/TotalValuationChart"));
const StackedBenefitsChart = lazy(
  () => import("./charts/StackedBenefitsChart"),
);
const ComparisonMap = lazy(() => import("./maps/ComparisonMap"));

export default function ScenarioComparison() {
  const { t } = useTranslation();

  return (
    <div className="py-10">
      <h3 className="text-gray-800 pb-8">{t("scenario_comp_title")}</h3>
      <div className="mb-10 overflow-x-auto">
        <ComparisonTable />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="w-full h-[60vh]">
          <Suspense fallback={<div className="h-full" />}>
            <TotalValuationChart />
          </Suspense>
          <p className="my-4 text-gray-800 book-intro-sm max-w-4xl">
            {t("total_valuation_bar")}
          </p>
        </div>
        <Suspense fallback={<div />}>
          <ComparisonMap />
        </Suspense>
      </div>

      <div className="w-full h-[60vh] my-20">
        <Suspense fallback={<div className="h-full" />}>
          <StackedBenefitsChart />
        </Suspense>
        <p className="my-4 text-gray-800 book-intro-sm max-w-4xl">
          {t("stacked_bar")}
        </p>
      </div>
    </div>
  );
}
