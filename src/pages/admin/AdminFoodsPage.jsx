import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";
import SearchBar from "../../components/common/SearchBar";
import Modal from "../../components/common/Modal";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { foodService } from "../../services/foodService";

export default function AdminFoodsPage() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [toDelete, setToDelete] = useState(null);

  const load = () => {
    setLoading(true);
    foodService.getAll().then(setFoods).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const confirmDelete = async () => {
    if (!toDelete) return;
    await foodService.remove(toDelete._id);
    setFoods((prev) => prev.filter((f) => f._id !== toDelete._id));
    setToDelete(null);
  };
  
  const filtered = foods.filter((f) => {
    const q = f.name.toLowerCase().includes(query.toLowerCase());
    const c = filter === "All" || (filter === "Available" ? f.available : !f.available);
    return q && c;
  });

  return (
    <AdminLayout title="Foods">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:flex-1"><SearchBar value={query} onChange={setQuery} placeholder="Search foods..." /></div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-full border border-input bg-card px-4 py-2.5 text-sm">
          <option>All</option><option>Available</option><option>Unavailable</option>
        </select>
        <Link to="/admin/foods/add" className="btn-brand inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
          <Plus className="h-4 w-4" /> Add food
        </Link>
      </div>

      {loading ? (
        <Loader />
      ) : filtered.length === 0 ? (
        <EmptyState title="No foods" description="Add your first dish to get started." />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="p-3 text-left">Image</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-center">Available</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((f) => (
                  <tr key={f._id} className="border-t border-border">
                    <td className="p-3"><img src={f.image} alt="" className="h-12 w-12 rounded-lg object-cover" /></td>
                    <td className="p-3 font-medium">{f.name}</td>
                    <td className="p-3 text-muted-foreground">{f.category}</td>
                    <td className="p-3 text-right font-semibold">${f.price.toFixed(2)}</td>
                    <td className="p-3 text-center">
                      <span className={`rounded-full px-2 py-1 text-xs font-semibold ${f.available ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                        {f.available ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex justify-end gap-1">
                        <Link to="/menu/$id" params={{ id: f._id }} className="grid h-8 w-8 place-items-center rounded-md hover:bg-muted" aria-label="View">
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link to="/admin/foods/edit/$id" params={{ id: f._id }} className="grid h-8 w-8 place-items-center rounded-md hover:bg-muted" aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button onClick={() => setToDelete(f)} className="grid h-8 w-8 place-items-center rounded-md text-destructive hover:bg-destructive/10" aria-label="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        title="Delete this food?"
        footer={
          <>
            <button onClick={() => setToDelete(null)} className="rounded-md border border-input px-4 py-2 text-sm hover:bg-muted">Cancel</button>
            <button onClick={confirmDelete} className="rounded-md bg-destructive px-4 py-2 text-sm font-semibold text-white hover:brightness-110">Delete</button>
          </>
        }
      >
        Are you sure you want to remove <b>{toDelete?.name}</b>? This action cannot be undone.
      </Modal>
    </AdminLayout>
  );
}
