import { createFileRoute } from "@tanstack/react-router";
import CartPage from "../pages/customer/CartPage";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — Savora" }] }),
  component: CartPage,
});
