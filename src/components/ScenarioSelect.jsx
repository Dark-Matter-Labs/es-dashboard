import { useId } from "react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { SCENARIOS } from "../data/scenarios";

export default function ScenarioSelect({ value, onChange }) {
  const { t } = useTranslation();
  const id = useId();

  return (
    <>
      <label htmlFor={id} className="block medium-info-sm text-gray-700">
        {t("scenario")}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="book-info-md mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
      >
        {SCENARIOS.map((scenario) => (
          <option key={scenario.id} value={scenario.id}>
            {t(`valuation.scenarios.${scenario.id}.title`)}
          </option>
        ))}
      </select>
    </>
  );
}

ScenarioSelect.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
