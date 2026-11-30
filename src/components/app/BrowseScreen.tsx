import { useState } from "react";
import { Search } from "lucide-react";
import { statusOf, type Auction, type AuctionStatus } from "../../lib/bidding";
import { useAuctions } from "./AuctionStore";
import { AuctionCard } from "./AuctionCard";

const CATEGORIES = ["All", "Shopping", "Food & Drink", "Entertainment", "Tech"] as const;
const STATUSES: Array<{ label: string; value: AuctionStatus | "all" }> = [
  { label: "All", value: "all" },
  { label: "Live", value: "live" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ended", value: "ended" },
];

export function BrowseScreen() {
  const { now, auctions, points } = useAuctions();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [st, setSt] = useState<AuctionStatus | "all">("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const list = auctions.filter(
    (a: Auction) =>
      (cat === "All" || a.category === cat) &&
      (st === "all" || (now !== null && statusOf(a, now) === st)) &&
      (!q || a.brand.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)),
  );

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-background">
      <header className="sticky top-0 z-10 mb-3 border-b border-border bg-background/95 px-4 pb-3 pt-[max(env(safe-area-inset-top),1rem)] backdrop-blur">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-foreground">Browse</h1>
          <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{points} pts</span>
        </div>

        <label className="mt-3 flex items-center gap-2.5 rounded-xl border border-input bg-card px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-ring">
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

        <div
          className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1"
          role="group"
          aria-label="Category"
        >
          {CATEGORIES.map((c) => (
            <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>
          ))}
        </div>

        <div
          className="-mx-4 mt-1 flex gap-2 overflow-x-auto px-4 pb-1"
          role="group"
          aria-label="Status"
        >
          {STATUSES.map((s) => (
            <Chip key={s.value} small active={st === s.value} onClick={() => setSt(s.value)}>{s.label}</Chip>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        {now !== null && list.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            {q ? `No auctions match “${query}”.` : "No auctions here right now."}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {now !== null && list.map((a) => <AuctionCard key={a.id} a={a} now={now} />)}
        </div>
      </main>
    </div>
  );
}

function Chip({ active, small, onClick, children }: { active: boolean; small?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-full border font-semibold ${small ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm"} ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`}
    >
      {children}
    </button>
  );
}
