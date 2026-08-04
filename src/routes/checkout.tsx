import { createFileRoute } from "@tanstack/react-router";
import CheckoutPage from "../pages/customer/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Savora" }] }),
  component: CheckoutPage,
});
