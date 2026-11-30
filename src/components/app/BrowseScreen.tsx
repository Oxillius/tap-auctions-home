import { useState } from "react";
import { ChevronDown, ChevronLeft, Search, SlidersHorizontal, X } from "lucide-react";
import { statusOf, type Auction, type AuctionStatus } from "../../lib/bidding";
import { useAuctions } from "./AuctionStore";
import { AuctionCard } from "./AuctionCard";

const CATEGORIES = ["All", "Gift Cards", "Electronics", "Gaming", "Home & Kitchen", "Tools", "Bids"] as const;
const MAIN = ["All", "Gift Cards", "Electronics", "Gaming"] as const;
const MORE = ["Home & Kitchen", "Tools", "Bids"] as const;
const STATUSES: Array<{ label: string; value: AuctionStatus | "all" }> = [
  { label: "All", value: "all" },
  { label: "Live", value: "live" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Ended", value: "ended" },
];

export function BrowseScreen() {
  const { now, auctions } = useAuctions();
  const [showSearch, setShowSearch] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showMore, setShowMore] = useState(false);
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
      <header className="sticky top-0 z-10 mb-3 bg-background/95 px-4 pb-2.5 pt-[max(env(safe-area-inset-top),0.75rem)] backdrop-blur">
        {showSearch ? (
          <div className="flex items-center gap-2">
            <IconBtn
              label="Close search"
              onClick={() => {
                setShowSearch(false);
                setQuery("");
              }}
            >
              <ChevronLeft className="size-4" strokeWidth={2} aria-hidden />
            </IconBtn>
            <label className="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-[14px] border border-ink bg-card px-3.5 focus-within:ring-2 focus-within:ring-ring">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <input
                type="text"
                inputMode="search"
                autoFocus
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gift cards"
                aria-label="Search gift cards"
                className="w-full min-w-0 bg-transparent text-base text-foreground outline-hidden placeholder:text-muted-foreground"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="grid size-5 shrink-0 place-items-center rounded-full bg-muted-foreground text-background"
                >
                  <X className="size-3" strokeWidth={2.5} aria-hidden />
                </button>
              )}
            </label>
            <IconBtn label="Filters" active={showFilters} onClick={() => setShowFilters((v) => !v)}>
              <SlidersHorizontal className="size-4" strokeWidth={2} aria-hidden />
            </IconBtn>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h1 className="truncate font-display text-3xl font-semibold tracking-tight text-foreground">Browse</h1>
            <div className="flex shrink-0 gap-2">
              <IconBtn label="Search" active={showSearch} onClick={() => setShowSearch((v) => !v)}>
                <Search className="size-4" strokeWidth={2} aria-hidden />
              </IconBtn>
              <IconBtn label="Filters" active={showFilters} onClick={() => setShowFilters((v) => !v)}>
                <SlidersHorizontal className="size-4" strokeWidth={2} aria-hidden />
              </IconBtn>
            </div>
          </div>
        )}

        <div className="relative mt-3">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Category">
            {MAIN.map((c) => (
              <Chip
                key={c}
                active={cat === c}
                onClick={() => {
                  setCat(c);
                  setShowMore(false);
                }}
              >
                {c}
              </Chip>
            ))}
            <Chip active={MORE.includes(cat as (typeof MORE)[number])} onClick={() => setShowMore((v) => !v)}>
              <span className="inline-flex items-center gap-1">
                {MORE.includes(cat as (typeof MORE)[number]) ? cat : "More"}{" "}
                <ChevronDown className="size-4" aria-hidden />
              </span>
            </Chip>
          </div>
          {showMore && (
            <div className="absolute right-0 top-full z-20 mt-1 min-w-40 rounded-2xl border border-border bg-card p-1.5 shadow-lg">
              {MORE.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c);
                    setShowMore(false);
                  }}
                  className={`block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold ${cat === c ? "bg-muted" : ""}`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {showFilters && (
          <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Status">
            {STATUSES.map((s) => (
              <Chip key={s.value} small active={st === s.value} onClick={() => setSt(s.value)}>
                {s.label}
              </Chip>
            ))}
          </div>
        )}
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

function Chip({
  active,
  small,
  onClick,
  children,
}: {
  active: boolean;
  small?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-[12px] border font-semibold ${small ? "px-3 py-1 text-xs" : "px-3.5 py-1 text-sm"} ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
    >
      {children}
    </button>
  );
}

function IconBtn({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-[12px] border shadow-xs ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
    >
      {children}
    </button>
  );
}
