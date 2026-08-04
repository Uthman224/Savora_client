import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import CustomerLayout from "../../layouts/CustomerLayout";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeItem, total } = useCart();

  return (
    <CustomerLayout>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Your cart</h1>

        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            description="Add some delicious items from our menu."
            action={<Link to="/menu" className="btn-brand rounded-full px-5 py-2.5 text-sm font-semibold">Browse menu</Link>}
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-3">
              {items.map((i) => (
                <div key={i._id} className="grid grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-3 sm:grid-cols-[96px_minmax(0,1fr)_auto_auto]">
                  <img src={i.image} alt={i.name} className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24" />
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">{i.name}</h3>
                    <p className="text-xs text-muted-foreground">{i.category}</p>
                    <p className="mt-1 text-sm font-semibold text-brand">${i.price.toFixed(2)}</p>
                  </div>
                  <div className="col-span-1 flex items-center gap-1 rounded-full border border-input">
                    <button onClick={() => updateQty(i._id, i.qty - 1)} className="grid h-8 w-8 place-items-center hover:bg-muted rounded-l-full">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                    <button onClick={() => updateQty(i._id, i.qty + 1)} className="grid h-8 w-8 place-items-center hover:bg-muted rounded-r-full">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(i._id)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-destructive hover:bg-destructive/10"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold">Order summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>Free</span></div>
                <div className="my-3 border-t border-border" />
                <div className="flex justify-between text-base font-bold"><span>Total</span><span className="text-brand">${total.toFixed(2)}</span></div>
              </div>
              <Link
                to="/checkout"
                className="btn-brand mt-5 block rounded-full py-3 text-center font-semibold"
              >
                Proceed to checkout
              </Link>
            </aside>
          </div>
        )}
      </section>
    </CustomerLayout>
  );
}
