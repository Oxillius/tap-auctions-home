import { useEffect, useMemo, useState } from "react";
import { Search, Home, LayoutGrid, Gavel, User } from "lucide-react";
import { formatCountdown, isFinalMinute } from "../../lib/countdown";

type Auction = {
  id: string;
  brand: string;
  name: string;
  value: number;
  price: number;
  startsAt: number;
  endsAt: number;
};

// Sample auctions; offsets (seconds) from page load.
const SAMPLE: Array<Omit<Auction, "startsAt" | "endsAt"> & { start: number; end: number }> = [
  { id: "1", brand: "Amazon", name: "$50 Amazon Gift Card", value: 50, price: 3.42, start: -3600, end: 45 },
  { id: "2", brand: "Starbucks", name: "$25 Starbucks Card", value: 25, price: 1.18, start: -900, end: 8 },
  { id: "3", brand: "Target", name: "$100 Target Gift Card", value: 100, price: 7.6, start: -7200, end: 3 * 3600 + 125 },
  { id: "4", brand: "Apple", name: "$100 Apple Gift Card", value: 100, price: 12.04, start: -60, end: 2 * 86400 + 4 * 3600 + 300 },
  { id: "5", brand: "Netflix", name: "$30 Netflix Card", value: 30, price: 0, start: 2 * 3600 + 900, end: 5 * 3600 },
  { id: "6", brand: "DoorDash", name: "$40 DoorDash Card", value: 40, price: 0, start: 86400 + 6 * 3600, end: 2 * 86400 },
];

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function HomeScreen() {
  const now = useNow();
  const [base, setBase] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  useEffect(() => setBase(Date.now()), []);

  const auctions = useMemo<Auction[]>(
    () =>
      base === null
        ? []
        : SAMPLE.map(({ start, end, ...a }) => ({ ...a, startsAt: base + start * 1000, endsAt: base + end * 1000 })),
    [base],
  );
  const q = query.trim().toLowerCase();
  const filtered = auctions.filter((a) => !q || a.brand.toLowerCase().includes(q) || a.name.toLowerCase().includes(q));

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-background">
      <header className="sticky top-0 z-10 bg-background/95 px-4 pb-3 pt-[max(env(safe-area-inset-top),1rem)] backdrop-blur border-b border-border mb-3">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-foreground">Tap Auctions</h1>
          <span className="shrink-0 text-base font-bold tabular-nums text-foreground">240 pts</span>
        </div>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <label className="flex min-w-0 items-center gap-2 rounded-full border border-input bg-card px-4 py-2.5 focus-within:ring-2 focus-within:ring-ring">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gift cards"
              aria-label="Search gift cards"
              className="w-full min-w-0 bg-transparent text-base text-foreground outline-hidden placeholder:text-muted-foreground"
            />
          </label>
          <button
            type="button"
            onClick={() => alert("Points Shop coming soon")}
            className="shrink-0 text-sm font-bold text-primary underline decoration-2 underline-offset-4"
          >
            Get points
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        {now !== null && filtered.length === 0 && base !== null && (
          <p className="py-12 text-center text-muted-foreground">No auctions match “{query}”.</p>
        )}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {now !== null && filtered.map((a) => <AuctionCard key={a.id} a={a} now={now} />)}
        </div>
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
      >
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {[
            { label: "Home", Icon: Home },
            { label: "Browse", Icon: LayoutGrid },
            { label: "My Auctions", Icon: Gavel },
            { label: "Profile", Icon: User },
          ].map(({ label, Icon }) => {
            const active = label === "Home";
            return (
              <li key={label}>
                <button
                  type="button"
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`}
                >
                  <Icon className="size-5" aria-hidden />
                  {label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function AuctionCard({ a, now }: { a: Auction; now: number }) {
  const upcoming = now < a.startsAt;
  const left = a.endsAt - now;
  const ended = !upcoming && left <= 0;
  const urgent = !upcoming && isFinalMinute(left);

  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-bold uppercase tracking-wider text-muted-foreground">{a.brand}</span>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
            upcoming ? "bg-secondary text-secondary-foreground" : ended ? "bg-muted text-muted-foreground" : "bg-accent text-accent-foreground"
          }`}
        >
          {upcoming ? "Soon" : ended ? "Ended" : "Live"}
        </span>
      </div>
      <p className="mt-3 font-display text-3xl font-bold tabular-nums text-card-foreground">${a.value}</p>
      <h3 className="mt-0.5 line-clamp-2 min-h-[2.5em] text-sm leading-tight text-muted-foreground">{a.name}</h3>
      <div className="mt-3 border-t border-border pt-3">
        <p className={`text-xs ${urgent ? "text-urgent" : "text-muted-foreground"}`}>
          {upcoming ? "Starts in" : ended ? "Final price" : "Ends in"}
          {!upcoming && <> · <span className="tabular-nums">${a.price.toFixed(2)}</span></>}
        </p>
        <p className={`font-mono text-lg font-bold tabular-nums ${urgent ? "text-urgent" : ended ? "text-muted-foreground" : "text-foreground"}`}>
          {upcoming ? formatCountdown(a.startsAt - now) : ended ? "Ended" : formatCountdown(left)}
        </p>
      </div>
      <button
        type="button"
        disabled={ended || upcoming}
        className="mt-3 rounded-full bg-primary py-2 text-sm font-bold text-primary-foreground active:scale-95 disabled:bg-muted disabled:text-muted-foreground"
      >
        {upcoming ? "Upcoming" : ended ? "Closed" : "Tap to bid"}
      </button>
    </article>
  );
}
