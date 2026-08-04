import { createFileRoute } from "@tanstack/react-router";
import MenuPage from "../pages/customer/MenuPage";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [{ title: "Menu — Savora" }, { name: "description", content: "Browse all our dishes." }] }),
  component: MenuPage,
});
