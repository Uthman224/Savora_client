import { createFileRoute } from "@tanstack/react-router";
import AdminLogin from "../pages/admin/LoginPage";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin
});
