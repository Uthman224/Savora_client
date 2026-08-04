import { useEffect, useState } from "react";
import { UtensilsCrossed, Tags, ShoppingBag, DollarSign } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";
import StatsCard from "../../components/admin/StatsCard";
import { foodService } from "../../services/foodService";
import { categoryService } from "../../services/categoryService";
import { orderService } from "../../services/orderService";

const statusColor = {
  Pending: "bg-warning/15 text-warning",
  Preparing: "bg-blue-500/15 text-blue-600",
  Ready: "bg-purple-500/15 text-purple-600",
  Delivered: "bg-success/15 text-success",
  Cancelled: "bg-destructive/15 text-destructive",
};

export default function DashboardPage() {
  const [stats, setStats] = useState({ foods: 0, cats: 0, orders: 0, revenue: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    Promise.all([foodService.getAll(), categoryService.getAll(), orderService.getAll()]).then(
      ([f, c, o]) => {
        const revenue = o.filter((x) => x.status === "Delivered").reduce((s, x) => s + x.total, 0);
        setStats({ foods: f.length, cats: c.length, orders: o.length, revenue });
        setRecent(o.slice(0, 5));
      }
    );
  }, []);

  return (
    <AdminLayout title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="Total Foods" value={stats.foods} icon={UtensilsCrossed} tint="brand" trend="+3 this week" />
        <StatsCard label="Categories" value={stats.cats} icon={Tags} tint="accent" />
        <StatsCard label="Orders" value={stats.orders} icon={ShoppingBag} tint="warning" trend="+12% vs last week" />
        <StatsCard label="Revenue" value={`$${stats.revenue.toFixed(2)}`} icon={DollarSign} tint="success" trend="+8.4%" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <h3 className="mb-4 font-semibold">Recent orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs uppercase text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="py-2 text-left">Order</th>
                  <th className="py-2 text-left">Customer</th>
                  <th className="py-2 text-right">Total</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((o) => (
                  <tr key={o._id} className="border-b border-border/60 last:border-0">
                    <td className="py-3 font-medium">#{o._id.slice(-4)}</td>
                    <td className="py-3">{o.customer.name}</td>
                    <td className="py-3 text-right"> ${(o.totalPrice ?? 0).toFixed(2)}</td>
                    <td className="py-3 text-right">
                      <span className={`rounded-full px-2 py-1 text-xs font-semibold ${statusColor[o.status]}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="mb-4 font-semibold">Weekly revenue</h3>
          <div className="flex h-40 items-end gap-2">
            {[40, 65, 50, 80, 60, 90, 75].map((v, i) => (
              <div key={i} className="flex-1 rounded-t-lg bg-brand/80" style={{ height: `${v}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
