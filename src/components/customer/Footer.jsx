import { UtensilsCrossed, Camera, ThumbsUp, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-brand-foreground">
              <UtensilsCrossed className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold">Savora.</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Authentic flavors, delivered fresh. Order from our chef-curated menu in seconds.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Menu</li><li>Categories</li><li>About</li><li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Hours</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Mon – Fri: 10am – 10pm</li>
            <li>Sat – Sun: 11am – 11pm</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Follow us</h4>
          <div className="flex gap-2">
            {[Camera, ThumbsUp, Send].map((Ic, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-muted hover:bg-brand-soft hover:text-brand">
                <Ic className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Savora Restaurant. All rights reserved.
      </div>
    </footer>
  );
}
