export default function StatsCard({ label, value, icon: Icon, trend, tint = "brand" }) {
  const tintClasses = {
    brand: "bg-brand-soft text-brand",
    success: "bg-success/10 text-success",
    warning: "bg-warning/15 text-warning",
    accent: "bg-accent text-accent-foreground",
  };
  return (
    <div className="card-hover rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
          {trend && <p className="mt-1 text-xs text-success">{trend}</p>}
        </div>
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tintClasses[tint]}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
