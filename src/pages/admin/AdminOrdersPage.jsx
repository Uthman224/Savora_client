import { useEffect, useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import Loader from "../../components/common/Loader";
import { orderService } from "../../services/orderService";

const STATUSES = ["Pending", "Preparing", "Ready", "Delivered", "Cancelled"];
const statusColor = {
  Pending: "bg-warning/15 text-warning",
  Preparing: "bg-blue-500/15 text-blue-600",
  Ready: "bg-purple-500/15 text-purple-600",
  Delivered: "bg-success/15 text-success",
  Cancelled: "bg-destructive/15 text-destructive",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    orderService.getAll().then(setOrders).finally(() => setLoading(false));
  }, []);

  const setStatus = async (id, status) => {
    await orderService.updateStatus(id, status);
    setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
  };

  const list = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <AdminLayout title="Orders">
      <div className="mb-5 flex flex-wrap gap-2">
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === s ? "bg-brand text-brand-foreground" : "border border-input bg-card hover:bg-muted"}`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? <Loader /> : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Order ID</th>
                  <th className="p-3 text-left">Customer</th>
                  <th className="p-3 text-left">Phone</th>
                  <th className="p-3 text-left">Items</th>
                  <th className="p-3 text-right">Total</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {list.map((o) => (
                  <tr key={o._id} className="border-t border-border align-top">
                    <td className="p-3 font-medium">#{o._id.slice(-4)}</td>
                    <td className="p-3">{o.customer}</td>
                    <td className="p-3 text-muted-foreground">{o.phone}</td>
                    <td className="p-3 text-muted-foreground">{o.items.map((i) => `${i.name}×${i.qty}`).join(", ")}</td>
                    <td className="p-3 text-right font-semibold">${o.total.toFixed(2)}</td>
                    <td className="p-3 text-muted-foreground">{o.date}</td>
                    <td className="p-3">
                      <select
                        value={o.status}
                        onChange={(e) => setStatus(o._id, e.target.value)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold outline-none ${statusColor[o.status]}`}
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
