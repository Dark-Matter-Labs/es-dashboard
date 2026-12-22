import { useTranslation } from "react-i18next";
import { SCENARIOS } from "../data/scenarios";
import DataInfoPopover from "./DataInfoPopover";

// Tailwind needs complete class names, so these cannot be built from colours.
const HEADER_COLOURS = {
  baseline: "bg-[#2B986F99] border-t-[#2B986F]",
  optimistic: "bg-[#DF7AAF99] border-t-[#DF7AAF]",
  realistic: "bg-[#9B185D99] border-t-[#9B185D]",
  alternative: "bg-[#E0581399] border-t-[#E05813]",
};

export default function ComparisonTable() {
  const { t } = useTranslation();

  const rows = [
    {
      id: "detail",
      value: ({ id }) => t(`valuation.scenarios.${id}.detail`),
    },
    { id: "trees", label: t("tree_number"), value: ({ trees }) => trees },
    {
      id: "canopy",
      label: `${t("canopy_cover")} (Ha)`,
      value: ({ canopyCover }) => canopyCover,
    },
    { id: "total", label: t("total"), value: ({ summary }) => summary.total },
    {
      id: "climate",
      label: t("climate_reg"),
      info: t("climate_reg_desc"),
      value: ({ summary }) => summary.climate,
    },
    {
      id: "water",
      label: t("water_mgmt"),
      info: t("water_mgmt_desc"),
      value: ({ summary }) => summary.water,
    },
    {
      id: "health",
      label: t("health"),
      info: t("health_desc"),
      value: ({ summary }) => summary.health,
    },
    {
      id: "perTree",
      label: t("value_per_tree"),
      value: ({ summary }) => summary.perTree,
    },
  ];

  return (
    <table className="min-w-full bg-white border book-info-md">
      <thead>
        <tr>
          <th className="px-6 py-3 border-b text-left text-sm font-semibold text-gray-800" />
          {SCENARIOS.map(({ id, label }) => (
            <th
              key={id}
              className={`px-6 py-3 border-b border-t-4 text-center text-sm font-semibold text-gray-800 ${HEADER_COLOURS[id]}`}
            >
              {t(label)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td
              className={`px-6 py-4 border-b text-sm font-bold text-gray-600 ${row.info ? "flex items-center" : ""}`}
            >
              {row.label}
              {row.info && <DataInfoPopover description={row.info} />}
            </td>
            {SCENARIOS.map((scenario) => (
              <td
                key={scenario.id}
                className="px-6 py-4 border-b text-sm text-gray-600"
              >
                {row.value(scenario)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
