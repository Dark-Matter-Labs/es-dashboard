import { useTranslation } from "react-i18next";
import { LANGUAGES, setLanguage } from "../i18n";

export default function LangSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <select
      name="lang"
      aria-label={t("language")}
      value={i18n.language}
      onChange={(event) => setLanguage(event.target.value)}
      className="bold-intro-sm rounded-md border-0 py-1.5 pl-3 pr-2 text-gray-900 uppercase"
    >
      {LANGUAGES.map((lang) => (
        <option key={lang} value={lang}>
          {lang}
        </option>
      ))}
    </select>
  );
}
