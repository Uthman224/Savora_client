import { Link } from "@tanstack/react-router";
import { Star, Plus } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function FoodCard({ food }) {
  const { addItem } = useCart();
  return (
    <div className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <Link to="/menu/$id" params={{ id: food._id }} className="relative block aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            food.available ? "bg-success/90 text-white" : "bg-destructive/90 text-white"
          }`}
        >
          {food.available ? "Available" : "Sold out"}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur">
          <Star className="h-3 w-3 fill-warning text-warning" />
          {food.rating}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{food.name}</h3>
            <p className="text-xs text-muted-foreground">{food.category}</p>
          </div>
          <span className="shrink-0 text-lg font-bold text-brand">${food.price.toFixed(2)}</span>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{food.description}</p>
        <div className="mt-2 flex items-center gap-2">
          <Link
            to="/menu/$id"
            params={{ id: food._id }}
            className="flex-1 rounded-full border border-input px-3 py-2 text-center text-sm font-medium hover:bg-muted"
          >
            Details
          </Link>
          <button
          
            disabled={!food.available}
            onClick={() => addItem(food, 1)}
            className="btn-brand grid h-10 w-10 place-items-center rounded-full disabled:opacity-50"
            aria-label="Add to cart"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
