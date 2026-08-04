import { useEffect, useMemo, useState } from "react";
import CustomerLayout from "../../layouts/CustomerLayout";
import FoodCard from "../../components/customer/FoodCard";
import SearchBar from "../../components/common/SearchBar";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Pagination from "../../components/common/Pagination";
import { foodService } from "../../services/foodService";
import { categoryService } from "../../services/categoryService";

const PAGE_SIZE = 8;

export default function MenuPage() {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("name-asc");
  const [page, setPage] = useState(1);

  useEffect(() => {
    Promise.all([foodService.getAll(), categoryService.getAll()])
      .then(([f, c]) => { setFoods(f); setCategories(c); })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...foods];
    if (query) list = list.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));
    if (category !== "All") list = list.filter((f) => f.category === category);
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name-desc": list.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [foods, query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [query, category, sort]);

  return (
    <CustomerLayout>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Our Menu</h1>
          <p className="mt-2 text-muted-foreground">Handpicked dishes made fresh to order.</p>
        </div>

        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="md:flex-1"><SearchBar value={query} onChange={setQuery} placeholder="Search dishes..." /></div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-input bg-card px-4 py-2.5 text-sm outline-none"
          >
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>

        <div className="mb-8 flex snap-x gap-2 overflow-x-auto pb-2">
          {["All", ...categories.map((c) => c.name)].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`snap-start whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                category === c ? "bg-brand text-brand-foreground" : "border border-input bg-card hover:bg-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader label="Loading menu..." />
        ) : filtered.length === 0 ? (
          <EmptyState title="No dishes found" description="Try a different search or category." />
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pageItems.map((f) => <FoodCard key={f._id} food={f} />)}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        )}
      </section>
    </CustomerLayout>
  );
}
