import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import de from "./locales/de.json";

export const LANGUAGES = ["de", "en"];
const DEFAULT_LANGUAGE = "de";

function languageFromUrl() {
  const lang = new URLSearchParams(window.location.search).get("lang");
  return LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

i18n.on("languageChanged", (lang) => {
  document.documentElement.lang = lang;
});

i18n.use(initReactI18next).init({
  resources: { en, de },
  lng: languageFromUrl(),
  interpolation: {
    escapeValue: false, // React already escapes
  },
});

// Follow the browser's back and forward buttons.
window.addEventListener("popstate", () => {
  i18n.changeLanguage(languageFromUrl());
});

/** Switch language and record it in the URL so the link can be shared. */
export function setLanguage(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  window.history.pushState({}, "", url);
  i18n.changeLanguage(lang);
}

export default i18n;
