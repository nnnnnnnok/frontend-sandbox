import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "ja", label: "JA" },
];

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="flex gap-1 ml-auto">
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          aria-pressed={i18n.language === code}
          className={`px-2 py-0.5 rounded text-sm font-medium transition-colors ${
            i18n.language === code
              ? "bg-white text-gray-800"
              : "text-gray-300 hover:text-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
