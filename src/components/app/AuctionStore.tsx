import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { placeBid, type Auction } from "../../lib/bidding";

export const ME = "you";

// Sample auctions; offsets (seconds) from page load.
const SAMPLE: Array<Omit<Auction, "startsAt" | "endsAt" | "lastBidder"> & { start: number; end: number }> = [
  { id: "1", brand: "Amazon", category: "Gift Cards", name: "$50 Amazon Gift Card", value: 50, price: 3.42, hot: true, start: -3600, end: 45 },
  { id: "2", brand: "Starbucks", category: "Gift Cards", name: "$25 Starbucks Card", value: 25, price: 1.18, start: -900, end: 8 },
  { id: "3", brand: "Target", category: "Gift Cards", name: "$100 Target Gift Card", value: 100, price: 7.6, hot: true, start: -7200, end: 5 },
  { id: "4", brand: "Apple", category: "Gift Cards", name: "$100 Apple Gift Card", value: 100, price: 12.04, start: -60, end: 2 * 86400 + 4 * 3600 + 300 },
  { id: "5", brand: "Netflix", category: "Gift Cards", name: "$30 Netflix Card", value: 30, price: 0, start: 2 * 3600 + 900, end: 5 * 3600 },
  { id: "6", brand: "DoorDash", category: "Gift Cards", name: "$40 DoorDash Card", value: 40, price: 0, start: 86400 + 6 * 3600, end: 2 * 86400 },
];

const LOOP_ID = "3";

export type BidRecord = { auctionId: string; price: number; at: number };

type Store = {
  now: number | null;
  points: number;
  auctions: Auction[];
  bids: BidRecord[];
  watchlist: string[];
  bid: (id: string) => void;
  addPoints: (n: number) => void;
  toggleWatch: (id: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function AuctionProvider({ children }: { children: ReactNode }) {
  const [now, setNow] = useState<number | null>(null);
  const [points, setPoints] = useState(240);
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [bids, setBids] = useState<BidRecord[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>(["4"]);

  useEffect(() => {
    const base = Date.now();
    setAuctions(SAMPLE.map(({ start, end, ...a }) => ({ ...a, startsAt: base + start * 1000, endsAt: base + end * 1000, lastBidder: null })));
    setNow(base);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Demo loop for the Target card: count 5→1, hold a second, then reset to 5 and add a cent.
  useEffect(() => {
    if (now === null) return;
    setAuctions((list) => {
      const a = list.find((x) => x.id === LOOP_ID);
      if (!a || a.endsAt - now > 500) return list;
      return list.map((x) => (x.id === LOOP_ID ? { ...x, endsAt: now + 5000, price: Math.round((x.price + 0.01) * 100) / 100 } : x));
    });
  }, [now]);

  const bid = useCallback(
    (id: string) => {
      const a = auctions.find((x) => x.id === id);
      if (!a) return;
      const t = Date.now();
      const r = placeBid(a, points, t, ME);
      if (!r.ok) {
        toast.error(r.reason === "no-points" ? "You're out of points. Get more to keep bidding." : "This auction isn't open for bids.");
        return;
      }
      setPoints(r.points);
      setAuctions((list) => list.map((x) => (x.id === id ? r.auction : x)));
      setBids((b) => [{ auctionId: id, price: r.auction.price, at: t }, ...b]);
      setNow(t);
    },
    [auctions, points],
  );

  const addPoints = useCallback((n: number) => setPoints((p) => p + n), []);

  const toggleWatch = useCallback(
    (id: string) => setWatchlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    [],
  );

  return (
    <Ctx.Provider value={{ now, points, auctions, bids, watchlist, bid, addPoints, toggleWatch }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuctions() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useAuctions must be inside AuctionProvider");
  return s;
}
