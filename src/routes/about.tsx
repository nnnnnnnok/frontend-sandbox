import type { Route } from "./+types/about";
import { useTranslation } from "react-i18next";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About" },
    { name: "description", content: "About this app" },
  ];
}

export default function About() {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{t("about.TITLE")}</h1>
      <p className="text-gray-600">{t("about.DESCRIPTION")}</p>
    </div>
  );
}
