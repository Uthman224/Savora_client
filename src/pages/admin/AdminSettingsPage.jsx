import { useState } from "react";
import AdminLayout from "../../layouts/AdminLayout";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    name: "Savora Restaurant",
    address: "12 Marina Road, Lagos",
    contact: "+234 800 000 0000",
    hours: "Mon–Sun: 10am – 11pm",
    logo: "",
  });
  const [saved, setSaved] = useState(false);

  const set = (k, v) => { setForm({ ...form, [k]: v }); setSaved(false); };
  const onLogo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = () => set("logo", String(r.result));
    r.readAsDataURL(file);
  };
  const submit = (e) => { e.preventDefault(); setSaved(true); };

  const inputClass = "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <AdminLayout title="Settings">
      <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-6">
        <div>
          <label className="mb-1 block text-sm font-medium">Restaurant name</label>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Logo</label>
          <input type="file" accept="image/*" onChange={onLogo} className="text-sm" />
          {form.logo && <img src={form.logo} alt="logo" className="mt-2 h-16 w-16 rounded-full object-cover" />}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Address</label>
          <input value={form.address} onChange={(e) => set("address", e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Contact number</label>
          <input value={form.contact} onChange={(e) => set("contact", e.target.value)} className={inputClass} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Opening hours</label>
          <input value={form.hours} onChange={(e) => set("hours", e.target.value)} className={inputClass} />
        </div>
        <div className="flex items-center justify-between pt-2">
          {saved && <span className="text-sm text-success">✓ Settings saved</span>}
          <button type="submit" className="btn-brand ml-auto rounded-full px-6 py-2.5 text-sm font-semibold">Save</button>
        </div>
      </form>
    </AdminLayout>
  );
}
