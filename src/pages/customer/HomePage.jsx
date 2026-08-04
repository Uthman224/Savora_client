import { Link } from "@tanstack/react-router";
import { ArrowRight, ChefHat, Clock, Truck, Sparkles } from "lucide-react";
import CustomerLayout from "../../layouts/CustomerLayout";
import FoodCard from "../../components/customer/FoodCard";
import CategoryCard from "../../components/customer/CategoryCard";
import { foods } from "../../data/foods";
import { categories } from "../../data/categories";

export default function HomePage() {
  const featured = foods.slice(0, 4);

  return (
    <CustomerLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5" /> Chef's fresh picks daily
            </span>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl md:text-6xl">
              Bold flavors. <span className="text-brand">Delivered hot.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
              From smoky jollof to wood-fired pizza, Savora brings your favorite dishes to your door in under 40 minutes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/menu" className="btn-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold">
                Order now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/menu" className="rounded-full border border-input px-6 py-3 font-semibold hover:bg-muted">
                Browse menu
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { icon: ChefHat, label: "50+ dishes" },
                { icon: Truck, label: "Free delivery" },
                { icon: Clock, label: "30 min avg" },
              ].map((f) => (
                <div key={f.label} className="rounded-2xl border border-border bg-card p-3 text-center">
                  <f.icon className="mx-auto mb-1 h-5 w-5 text-brand" />
                  <p className="text-xs font-medium">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[3rem] bg-brand-soft blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
              alt="Signature dish"
              className="relative aspect-square w-full rounded-[2.5rem] object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Explore categories</h2>
            <p className="mt-1 text-sm text-muted-foreground">Something for every craving.</p>
          </div>
          <Link to="/menu" className="hidden text-sm font-semibold text-brand hover:underline sm:inline">
            View all →
          </Link>
        </div>
        <div className="flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-6 md:overflow-visible">
          {categories.map((c) => (
            <div key={c._id} className="snap-start">
              <CategoryCard category={c} onClick={() => {}} />
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Featured dishes</h2>
          <Link to="/menu" className="text-sm font-semibold text-brand hover:underline">See menu →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((f) => <FoodCard key={f._id} food={f} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand to-destructive p-8 text-center text-white sm:p-14">
          <h3 className="text-2xl font-bold sm:text-4xl">Hungry? We're 3 taps away.</h3>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Skip the queue and order your favorites for pickup or delivery.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand hover:bg-white/90"
          >
            Start ordering <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </CustomerLayout>
  );
}
