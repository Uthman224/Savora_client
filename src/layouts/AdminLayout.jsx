import { useEffect, useState } from "react";
import { Menu, Bell } from "lucide-react";
import AdminSidebar from "../components/admin/AdminSidebar";
import { Navigate, useNavigate } from "@tanstack/react-router";

export default function AdminLayout({ title, children }) {
  const [open, setOpen] = useState(false);
    
  const token = window.sessionStorage.getItem("token");
  if (!token) {
    return <Navigate to="/admin/login" replace />
  }

  
  return (
    <div className="flex min-h-screen bg-muted/40">
      <AdminSidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-h-screen w-full min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-md hover:bg-muted lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="truncate text-lg font-semibold">{title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative grid h-9 w-9 place-items-center rounded-full bg-muted">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-brand" />
            </button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-bold text-brand-foreground">
              AK
            </div>
          </div>
        </header>
        <div className="flex-1 p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
