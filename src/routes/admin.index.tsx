import { createFileRoute } from "@tanstack/react-router";
import DashboardPage from "../pages/admin/DashboardPage";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin — Savora" }] }),
  component: DashboardPage,
});
