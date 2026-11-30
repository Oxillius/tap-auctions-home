import { useState } from "react";
import { ChevronDown, ChevronLeft, Coins, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { toast } from "sonner";
import { type Auction } from "../../lib/bidding";
import { MAIN, MORE, type Category } from "../../lib/categories";
import { DEFAULT_FILTERS, matchesFilters, type Filters } from "../../lib/filters";
import { useAuctions } from "./AuctionStore";
import { AuctionCard } from "./AuctionCard";
import { FilterSheet } from "./FilterSheet";

export function BrowseScreen() {
  const { now, auctions, points, watchlist, addPoints } = useAuctions();
  const [showSearch, setShowSearch] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [query, setQuery] = useState("");
  const add50 = () => {
    addPoints(50);
    toast.success("Added 50 free points");
  };
  const cat = filters.category as Category;
  const q = query.trim().toLowerCase();
  const list =
    now === null
      ? []
      : auctions.filter(
          (a: Auction) =>
            matchesFilters(a, now, points, watchlist, filters) &&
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
            <label className="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-[14px] border border-ink bg-card px-3.5">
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
            <PointsPill points={points} onAdd={add50} />
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h1 className="truncate font-display text-3xl font-semibold tracking-tight text-foreground">Browse</h1>
            <div className="flex shrink-0 items-center gap-2">
              <IconBtn label="Search" active={showSearch} onClick={() => setShowSearch((v) => !v)}>
                <Search className="size-4" strokeWidth={2} aria-hidden />
              </IconBtn>
              <PointsPill points={points} onAdd={add50} />
            </div>
          </div>
        )}

        <div className="relative mt-3">
          <div className="flex items-center gap-2">
            <div
              className="-ml-4 flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1 pl-4 [scrollbar-width:none]"
              role="group"
              aria-label="Category"
            >
              {MAIN.map((c) => (
                <Chip
                  key={c}
                  active={cat === c}
                  onClick={() => {
                    setFilters((f) => ({ ...f, category: c }));
                    setShowMore(false);
                  }}
                >
                  {c}
                </Chip>
              ))}
              <Chip active={MORE.includes(cat)} onClick={() => setShowMore((v) => !v)}>
                <span className="inline-flex items-center gap-1">
                  {MORE.includes(cat) ? cat : "More"}{" "}
                  <ChevronDown className="size-4" aria-hidden />
                </span>
              </Chip>
            </div>
            <IconBtn label="Filters" onClick={() => setSheetOpen(true)}>
              <SlidersHorizontal className="size-4" strokeWidth={2} aria-hidden />
            </IconBtn>
          </div>
          {showMore && (
            <div className="absolute right-0 top-full z-20 mt-1 min-w-40 rounded-2xl border border-border bg-card p-1.5 shadow-lg">
              {MORE.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({ ...f, category: c }));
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
      </header>

      <main className="flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        {now !== null && list.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            {q ? `No auctions match “${query}”.` : "No auctions here right now."}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {now !== null && list.map((a) => <AuctionCard key={a.id} a={a} now={now} showBid={false} />)}
        </div>
      </main>

      <FilterSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        value={filters}
        onApply={(f) => setFilters(f)}
        onClear={() => setFilters((f) => ({ ...DEFAULT_FILTERS, category: f.category }))}
      />
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-[12px] border px-3.5 py-1 text-sm font-semibold ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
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
      className={`grid size-8 shrink-0 place-items-center rounded-[12px] border shadow-xs ${active ? "border-ink bg-ink text-background" : "border-border bg-card text-foreground"}`}
    >
      {children}
    </button>
  );
}

function PointsPill({ points, onAdd }: { points: number; onAdd: () => void }) {
  return (
    <div className="flex h-8 shrink-0 items-center gap-1.5 rounded-[12px] border border-border bg-card px-2 shadow-xs">
      <Coins className="size-4 shrink-0 text-primary" aria-hidden />
      <span className="text-sm font-bold tabular-nums text-foreground">{points}</span>
      <button
        type="button"
        aria-label="Get points"
        onClick={onAdd}
        className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-background"
      >
        <Plus className="size-3.5" strokeWidth={2.5} aria-hidden />
      </button>
    </div>
  );
}
