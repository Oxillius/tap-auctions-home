import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PHOTOS } from "../app/AuctionCard";

// Placeholder winners until real auction results exist.
const WINNERS = [
  { id: "w1", winner: "Jasmine R.", brand: "Amazon", prize: "$50 Amazon Gift Card", minsAgo: 3, price: 2.87 },
  { id: "w2", winner: "Marcus T.", brand: "Starbucks", prize: "$25 Starbucks Card", minsAgo: 12, price: 0.94 },
  { id: "w3", winner: "Priya K.", brand: "Apple", prize: "$100 Apple Gift Card", minsAgo: 27, price: 6.41 },
  { id: "w4", winner: "Dylan M.", brand: "Target", prize: "$100 Target Gift Card", minsAgo: 48, price: 5.12 },
  { id: "w5", winner: "Sofia L.", brand: "DoorDash", prize: "$40 DoorDash Card", minsAgo: 75, price: 1.66 },
];

const ago = (m: number) => (m < 60 ? `${m}m ago` : `${Math.floor(m / 60)}h ago`);

export function RecentWinners() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % WINNERS.length), 5000);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const el = track.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  }, [index]);

  return (
    <section aria-label="Recent winners" className="mb-6">
      <div className="mb-2 flex items-center justify-between px-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Winners</h2>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex size-8 items-center justify-center rounded-[10px] border border-border text-foreground"
          aria-label={playing ? "Pause winners" : "Play winners"}
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
      <div ref={track} onTouchStart={() => setPlaying(false)} className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {WINNERS.map((w) => (
          <article key={w.id} className="grid w-[85%] shrink-0 snap-start grid-cols-[64px_minmax(0,1fr)] items-center gap-3 rounded-[16px] border border-auction-border bg-card p-2.5 shadow-auction">
            <img src={PHOTOS[w.brand]} alt={`${w.prize} photo`} width={64} height={64} loading="lazy" className="size-16 rounded-[10px] object-cover" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{w.winner} won</p>
              <p className="truncate text-sm text-muted-foreground">{w.prize}</p>
              <p className="mt-0.5 flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">{ago(w.minsAgo)}</span>
                <span className="text-foreground">Closing price <b className="tabular-nums text-auction-price">${w.price.toFixed(2)}</b></span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
