import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "@tanstack/react-router";
import AdminLayout from "../../layouts/AdminLayout";
import { foodService } from "../../services/foodService";
import { categoryService } from "../../services/categoryService";

export default function FoodFormPage({ mode = "add" }) {
  const navigate = useNavigate();
  const params = mode === "edit" ? useParams({ from: "/admin/foods/edit/$id" }) : { id: null };
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: "", category: "", price: "", description: "", ingredients: "", image: "", available: true,
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => { categoryService.getAll().then(setCategories); }, []);

  useEffect(() => {
    if (mode === "edit" && params.id) {
      foodService.getById(params.id).then((f) => {
        if (f) setForm({
          name: f.name, category: f.category, price: String(f.price),
          description: f.description, ingredients: f.ingredients.join(", "),
          image: f.image, available: f.available,
        });
      });
    }
  }, [mode, params.id]);

  const set = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.category) e.category = "Required";
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0) e.price = "Valid price required";
    if (!form.description.trim()) e.description = "Required";
    if (!form.image.trim()) e.image = "Image URL required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      ingredients: form.ingredients.split(",").map((s) => s.trim()).filter(Boolean),
      rating: 4.5,
    };
    try {
      console.log(payload)
      if (mode === "edit") await foodService.update(params.id, payload);
      else await foodService.create(payload);
      navigate({ to: "/admin/foods" });
    } finally { setSaving(false); }
  };

  const onImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set("image", String(reader.result));
    reader.readAsDataURL(file);
  };

  const inputClass = "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <AdminLayout title={mode === "edit" ? "Edit Food" : "Add Food"}>
      <form onSubmit={submit} className="max-w-3xl space-y-4 rounded-2xl border border-border bg-card p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Food name</label>
            <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)} className={inputClass}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c._id} value={c.name}>{c.name}</option>)}
            </select>
            {errors.category && <p className="mt-1 text-xs text-destructive">{errors.category}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Price ($)</label>
            <input type="number" step="0.01" value={form.price} onChange={(e) => set("price", e.target.value)} className={inputClass} />
            {errors.price && <p className="mt-1 text-xs text-destructive">{errors.price}</p>}
          </div>
          <div className="flex items-end">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.available} onChange={(e) => set("available", e.target.checked)} className="h-4 w-4 accent-brand" />
              Available
            </label>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} className={inputClass} />
          {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Ingredients (comma separated)</label>
          <input value={form.ingredients} onChange={(e) => set("ingredients", e.target.value)} className={inputClass} placeholder="Rice, Tomatoes, Onions" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Food image</label>
          <input type="file" accept="image/*" onChange={onImage} className="mb-2 text-sm" />
          <input value={form.image} onChange={(e) => set("image", e.target.value)} placeholder="Or paste image URL" className={inputClass} />
          {errors.image && <p className="mt-1 text-xs text-destructive">{errors.image}</p>}
          {form.image && <img src={form.image} alt="" className="mt-2 h-32 w-32 rounded-lg object-cover" />}
        </div>

        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <Link to="/admin/foods" className="rounded-full border border-input px-5 py-2.5 text-sm font-semibold hover:bg-muted">Cancel</Link>
          <button type="submit" disabled={saving} className="btn-brand rounded-full px-6 py-2.5 text-sm font-semibold disabled:opacity-50">
            {saving ? "Saving..." : "Save food"}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
