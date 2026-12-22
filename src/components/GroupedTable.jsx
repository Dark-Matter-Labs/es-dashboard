import { useMemo } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { buildBenefits } from "../data/buildScenario";
import { useFormatters } from "../formatters";

const COLUMNS = [
  { label: "benefit_group", width: "10%" },
  { label: "total", width: "8%" },
  { label: "tree_function", width: "11%" },
  { label: "tool", width: "30%" },
  { label: "benefit_quant", width: "15%" },
  { label: "value_per_year", width: "7%" },
];

const CELL = "px-6 py-4 border-b text-sm text-gray-600";

/**
 * Row span for each row when consecutive rows share the same value of `key`:
 * the run length on the first row of a run, 0 on the rows it covers.
 */
function rowSpans(rows, key) {
  const spans = [];
  let start = 0;
  rows.forEach((row, index) => {
    if (index > 0 && row[key] === rows[start][key]) {
      spans[start] += 1;
      spans.push(0);
    } else {
      start = index;
      spans.push(1);
    }
  });
  return spans;
}

export default function GroupedTable({ scenario }) {
  const { t } = useTranslation();
  const { formatEuro, formatNumber } = useFormatters();

  const groups = useMemo(
    () =>
      buildBenefits(scenario, t).map((group) => ({
        ...group,
        functionSpans: rowSpans(group.rows, "functionLabel"),
        toolSpans: rowSpans(group.rows, "tool"),
      })),
    [scenario, t],
  );

  return (
    <table className="sm:min-w-full bg-white border book-info-md sm:table-fixed">
      <thead>
        <tr>
          {COLUMNS.map(({ label, width }) => (
            <th
              key={label}
              width={width}
              className="px-6 py-3 border-b text-left text-sm font-semibold text-gray-800"
            >
              {t(label)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {groups.map((group) =>
          group.rows.map((row, index) => (
            <tr key={row.id}>
              {index === 0 && (
                <>
                  <td
                    style={{ background: group.colour, color: "white" }}
                    rowSpan={group.rows.length}
                    className="px-6 py-4 text-sm font-medium"
                  >
                    {group.label}
                  </td>
                  <td
                    rowSpan={group.rows.length}
                    className="px-6 py-4 text-sm text-gray-600"
                  >
                    {formatEuro(group.total)}
                  </td>
                </>
              )}
              {group.functionSpans[index] > 0 && (
                <td className={CELL} rowSpan={group.functionSpans[index]}>
                  {row.functionLabel}
                </td>
              )}
              {group.toolSpans[index] > 0 && (
                <td className={CELL} rowSpan={group.toolSpans[index]}>
                  {row.tool}
                </td>
              )}
              <td className={CELL}>
                {formatNumber(row.amount)} {row.unit}
              </td>
              <td className={CELL}>
                {row.perYear === 0 ? "-" : formatEuro(row.perYear)}
              </td>
            </tr>
          )),
        )}
      </tbody>
    </table>
  );
}

GroupedTable.propTypes = {
  scenario: PropTypes.object.isRequired,
};
