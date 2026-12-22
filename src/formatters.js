import { useTranslation } from "react-i18next";

const createFormatters = (lang) => {
  const euro = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  });
  const number = new Intl.NumberFormat(lang);
  return {
    formatEuro: (value) => euro.format(value),
    formatNumber: (value) => number.format(value),
  };
};

const FORMATTERS = { de: createFormatters("de"), en: createFormatters("en") };

/** Number formatting in the active language. */
export function useFormatters() {
  const { i18n } = useTranslation();
  return FORMATTERS[i18n.language];
}
