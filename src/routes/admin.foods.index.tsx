import { createFileRoute } from "@tanstack/react-router";
import AdminFoodsPage from "../pages/admin/AdminFoodsPage";

export const Route = createFileRoute("/admin/foods/")({
  component: AdminFoodsPage,
});
