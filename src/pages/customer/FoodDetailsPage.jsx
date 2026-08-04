import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, Star, ShoppingCart } from "lucide-react";
import CustomerLayout from "../../layouts/CustomerLayout";
import Loader from "../../components/common/Loader";
import { foodService } from "../../services/foodService";
import { useCart } from "../../context/CartContext";

export default function FoodDetailsPage() {
  const { id } = useParams({ from: "/menu/$id" });
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [food, setFood] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    foodService.getById(id).then((f) => setFood(f)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <CustomerLayout><Loader /></CustomerLayout>;
  if (!food)
    
    return (
      <CustomerLayout>
        <div className="mx-auto max-w-lg px-4 py-24 text-center">
          <h2 className="text-2xl font-bold">Dish not found</h2>
          <Link to="/menu" className="mt-4 inline-block text-brand hover:underline">Back to menu</Link>
        </div>
      </CustomerLayout>
    );

  return (
    <CustomerLayout>
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Link to="/menu" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-brand">
          <ArrowLeft className="h-4 w-4" /> Back to menu
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl bg-muted">
            <img src={food.image} alt={food.name} className="aspect-square w-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold uppercase tracking-wide text-brand">{food.category}</span>
            <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{food.name}</h1>
            <div className="mt-2 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" /> {food.rating}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${food.available ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                {food.available ? "Available" : "Sold out"}
              </span>
            </div>
            <p className="mt-4 text-muted-foreground">{food.description}</p>

            <div className="mt-6">
              <h3 className="mb-2 text-sm font-semibold">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {food.ingredients.map((i) => (
                  <span key={i} className="rounded-full bg-muted px-3 py-1 text-xs">{i}</span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-brand">${(food.price * qty).toFixed(2)}</span>
              <span className="text-sm text-muted-foreground">${food.price.toFixed(2)} each</span>
            </div>

            <div className="mt-6 grid grid-cols-[minmax(0,auto)_1fr] items-center gap-3 sm:flex sm:flex-wrap">
              <div className="inline-flex items-center rounded-full border border-input bg-card">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-11 w-11 place-items-center hover:bg-muted rounded-l-full">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="grid h-11 w-11 place-items-center hover:bg-muted rounded-r-full">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                disabled={!food.available}
                onClick={() => { addItem(food, qty); navigate({ to: "/cart" }); }}
                className="btn-brand inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold disabled:opacity-50"
              >
                <ShoppingCart className="h-4 w-4" /> Add to cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </CustomerLayout>
  );
}
