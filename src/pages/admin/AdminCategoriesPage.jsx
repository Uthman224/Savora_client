import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import AdminLayout from "../../layouts/AdminLayout";
import Modal from "../../components/common/Modal";
import { categoryService } from "../../services/categoryService";

export default function AdminCategoriesPage() {
  const [cats, setCats] = useState([]);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", icon: "🍽️" });

  const load = () => categoryService.getAll().then(setCats);
  useEffect(() => { load(); }, []);

  const openAdd = () => { setEditing({ new: true }); setForm({ name: "", description: "", icon: "🍽️" }); };
  const openEdit = (c) => { setEditing(c); setForm({ name: c.name, description: c.description, icon: c.icon }); };

  const save = async () => {
    if (!form.name.trim()) return;
    if (editing?.new) {
      const created = await categoryService.create(form);
      setCats((prev) => [...prev, created]);
    } else {
      console.log(editing._id, form)
      const updated = await categoryService.update(editing._id, form);
      setCats((prev) => prev.map((c) => (c._id === editing._id ? updated : c)));
    }
    setEditing(null);
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    await categoryService.remove(toDelete._id);
    setCats((prev) => prev.filter((c) => c._id !== toDelete._id));
    setToDelete(null);
  };

  return (
    <AdminLayout title="Categories">
      <div className="mb-5 flex justify-end">
        <button onClick={openAdd} className="btn-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
          <Plus className="h-4 w-4" /> Add category
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c) => (
          <div key={c._id} className="card-hover rounded-2xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <div className="mb-2 text-3xl">{c.icon}</div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-muted-foreground">{c.description}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(c)} className="grid h-8 w-8 place-items-center rounded-md hover:bg-muted">
                  <Pencil className="h-4 w-4" />
                </button>
                <button onClick={() => setToDelete(c)} className="grid h-8 w-8 place-items-center rounded-md text-destructive hover:bg-destructive/10">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.new ? "Add category" : "Edit category"}
        footer={
          <>
            <button onClick={() => setEditing(null)} className="rounded-md border border-input px-4 py-2 text-sm hover:bg-muted">Cancel</button>
            <button onClick={save} className="btn-brand rounded-md px-4 py-2 text-sm font-semibold">Save</button>
          </>
        }
      >
        <div className="space-y-3">
          <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="Emoji icon" className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm" />
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Category name" className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm" />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={2} className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm" />
        </div>
      </Modal>

      <Modal
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        title="Delete category?"
        footer={
          <>
            <button onClick={() => setToDelete(null)} className="rounded-md border border-input px-4 py-2 text-sm hover:bg-muted">Cancel</button>
            <button onClick={confirmDelete} className="rounded-md bg-destructive px-4 py-2 text-sm font-semibold text-white">Delete</button>
          </>
        }
      >
        Remove <b>{toDelete?.name}</b> permanently?
      </Modal>
    </AdminLayout>
  );
}
