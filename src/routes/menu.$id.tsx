import { createFileRoute } from "@tanstack/react-router";
import FoodDetailsPage from "../pages/customer/FoodDetailsPage";

export const Route = createFileRoute("/menu/$id")({
  component: FoodDetailsPage,
});
