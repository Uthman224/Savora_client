import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import CustomerLayout from "../../layouts/CustomerLayout";
import { useCart } from "../../context/CartContext";
import { orderService } from "../../services/orderService";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^[+()\d\s-]{7,}$/.test(form.phone)) e.phone = "Valid phone required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate() || items.length === 0) return;
    setSubmitting(true);
    try {
      console.log(form, items, total)
      const payload = {
        items: items.map(i => ({foodId: i._id, quantity: i.qty})),
        totalPrice: total,
        customer: {name: form.name, email: form.email, phoneNumber: form.phone},
        address: form.address,
        additionalNotes: form.notes
      }
      await orderService.create({ ...form, items, total });
      clear();
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <CustomerLayout>
        <section className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-success/15 text-success">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-bold">Order placed!</h1>
          <p className="mt-2 text-muted-foreground">Thank you {form.name || "friend"}, we're preparing your meal.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/menu" className="rounded-full border border-input px-5 py-2.5 text-sm font-semibold hover:bg-muted">Order more</Link>
            <button onClick={() => navigate({ to: "/" })} className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">
              Go home
            </button>
          </div>
        </section>
      </CustomerLayout>
    );
  }

  const field = (name, label, type = "text", extra = {}) => (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input
        type={type}
        value={form[name]}
        onChange={(e) => set(name, e.target.value)}
        className="w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        {...extra}
      />
      {errors[name] && <p className="mt-1 text-xs text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <CustomerLayout>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Checkout</h1>
        <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
            {field("name", "Full name")}
            <div className="grid gap-4 sm:grid-cols-2">
              {field("phone", "Phone", "tel")}
              {field("email", "Email", "email")}
            </div>
            {field("address", "Delivery address")}
            <div>
              <label className="mb-1 block text-sm font-medium">Additional notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold">Your order</h3>
            {items.length === 0 ? (
              <p className="text-sm text-muted-foreground">Cart is empty.</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {items.map((i) => (
                  <li key={i._id} className="flex justify-between gap-2">
                    <span className="truncate">{i.name} × {i.qty}</span>
                    <span className="shrink-0">${(i.price * i.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="my-4 border-t border-border" />
            <div className="flex justify-between text-base font-bold"><span>Total</span><span className="text-brand">${total.toFixed(2)}</span></div>
            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="btn-brand mt-5 block w-full rounded-full py-3 text-center font-semibold disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </aside>
        </form>
      </section>
    </CustomerLayout>
  );
}
