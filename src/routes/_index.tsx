import type { Route } from "./+types/_index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home" },
    { name: "description", content: "Welcome to the home page" },
  ];
}

export default function Index() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Home</h1>
      <p className="text-gray-600">React Router v7 + Vite のサンプルです。</p>
    </div>
  );
}
