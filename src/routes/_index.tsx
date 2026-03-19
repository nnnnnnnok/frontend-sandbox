import { useTranslation } from "react-i18next";
import type { Route } from "./+types/_index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home" },
    { name: "description", content: "Welcome to the home page" },
  ];
}

export default function Index() {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{t("main.TITLE")}</h1>
      <p className="text-gray-600">{t("main.DESCRIPTION")}</p>
    </div>
  );
}
