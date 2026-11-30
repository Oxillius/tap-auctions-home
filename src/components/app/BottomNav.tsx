import { Link } from "@tanstack/react-router";
import { Home, LayoutGrid, Gavel, User } from "lucide-react";

const TABS = [
  { label: "Home", to: "/", Icon: Home },
  { label: "Browse", to: "/browse", Icon: LayoutGrid },
  { label: "My Auctions", to: "/my-auctions", Icon: Gavel },
  { label: "Profile", to: "/profile", Icon: User },
] as const;

export function BottomNav() {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {TABS.map(({ label, to, Icon }) => (
          <li key={label}>
            <Link
              to={to}
              activeOptions={{ exact: true }}
              className="flex w-full flex-col items-center gap-0.5 py-2 text-[11px] font-semibold text-muted-foreground data-[status=active]:text-primary"
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Screen({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-background">
      <header className="sticky top-0 z-10 mb-3 border-b border-border bg-background/95 px-4 pb-3 pt-[max(env(safe-area-inset-top),1rem)] backdrop-blur">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          {right}
        </div>
      </header>
      <main className="flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">{children}</main>
    </div>
  );
}
