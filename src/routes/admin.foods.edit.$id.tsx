import { createFileRoute } from "@tanstack/react-router";
import FoodFormPage from "../pages/admin/FoodFormPage";

export const Route = createFileRoute("/admin/foods/edit/$id")({
  component: () => <FoodFormPage mode="edit" />,
});
