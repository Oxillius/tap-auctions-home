import { toast } from "sonner";
import { statusOf } from "../../lib/bidding";
import { ME, useAuctions } from "./AuctionStore";
import { Screen } from "./BottomNav";

export function ProfileScreen() {
  const { now, points, auctions, bids, addPoints } = useAuctions();
  const won = now === null ? 0 : auctions.filter((a) => a.lastBidder === ME && statusOf(a, now) === "ended").length;
  const nameOf = (id: string) => auctions.find((a) => a.id === id)?.name ?? "Auction";

  return (
    <Screen title="Profile">
      <div className="flex items-center gap-3">
        <div className="grid size-14 shrink-0 place-items-center rounded-full bg-secondary font-display text-xl font-bold text-secondary-foreground">JD</div>
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-foreground">Jordan Diaz</p>
          <p className="truncate text-sm text-muted-foreground">jordan@example.com</p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2">
        {[
          { k: "Points", v: points },
          { k: "Bids placed", v: bids.length },
          { k: "Won", v: won },
        ].map(({ k, v }) => (
          <div key={k} className="rounded-2xl border border-border bg-card p-3 text-center">
            <dd className="font-display text-2xl font-bold tabular-nums text-card-foreground">{v}</dd>
            <dt className="text-xs text-muted-foreground">{k}</dt>
          </div>
        ))}
      </dl>

      <button
        type="button"
        onClick={() => { addPoints(50); toast.success("Added 50 free points"); }}
        className="mt-4 w-full rounded-full bg-primary py-2.5 text-sm font-bold text-primary-foreground active:scale-95"
      >
        Get points
      </button>

      <h2 className="mt-6 mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Bid history</h2>
      {bids.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">Your bids will show up here.</p>
      ) : (
        <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
          {bids.slice(0, 20).map((b, i) => (
            <li key={`${b.at}-${i}`} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-3 py-2.5 text-sm">
              <span className="truncate text-card-foreground">{nameOf(b.auctionId)}</span>
              <span className="tabular-nums text-muted-foreground">${b.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  );
}
