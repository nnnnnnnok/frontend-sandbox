import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About" },
    { name: "description", content: "About this app" },
  ];
}

export default function About() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p className="text-gray-600">flatRoutes によるファイルベースルーティングのサンプルです。</p>
    </div>
  );
}
