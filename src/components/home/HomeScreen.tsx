import { useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { useAuctions } from "../app/AuctionStore";
import { AuctionCard } from "../app/AuctionCard";

export function HomeScreen() {
  const { now, points, auctions, addPoints } = useAuctions();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = auctions.filter((a) => !q || a.brand.toLowerCase().includes(q) || a.name.toLowerCase().includes(q));

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col bg-background">
      <header className="sticky top-0 z-10 bg-background/95 px-4 pb-3 pt-[max(env(safe-area-inset-top),1rem)] backdrop-blur border-b border-border mb-3">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-foreground">Tap Auctions</h1>
          <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{points} pts</span>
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
            onClick={() => { addPoints(50); toast.success("Added 50 free points"); }}
            className="shrink-0 text-sm font-bold text-primary underline decoration-2 underline-offset-4"
          >
            Get points
          </button>
        </div>
      </header>

      <main className="flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        {now !== null && filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">No auctions match “{query}”.</p>
        )}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {now !== null && filtered.map((a) => <AuctionCard key={a.id} a={a} now={now} showBid={false} />)}
        </div>
      </main>

    </div>
  );
}
