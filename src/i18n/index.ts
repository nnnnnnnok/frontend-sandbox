import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "~/locales/en.yml";
import ja from "~/locales/ja.yml";

const STORAGE_KEY = "app-language";
const DEFAULT_LANGUAGE = "ja";

const storedLang =
  typeof localStorage !== "undefined"
    ? (localStorage.getItem(STORAGE_KEY) ?? DEFAULT_LANGUAGE)
    : DEFAULT_LANGUAGE;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ja: { translation: ja },
  },
  lng: storedLang,
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem(STORAGE_KEY, lng);
  document.documentElement.lang = lng;
});

export default i18n;
