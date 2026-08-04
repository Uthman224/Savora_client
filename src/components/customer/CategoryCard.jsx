export default function CategoryCard({ category, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`card-hover flex min-w-[130px] flex-col items-center gap-2 rounded-2xl border p-5 text-center transition ${
        active ? "border-brand bg-brand-soft" : "border-border bg-card"
      }`}
    >
      <span className="text-3xl">{category.icon}</span>
      <span className="text-sm font-semibold">{category.name}</span>
      <span className="text-xs text-muted-foreground">{category.description}</span>
    </button>
  );
}
