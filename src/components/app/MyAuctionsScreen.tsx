import { Link } from "@tanstack/react-router";
import { statusOf } from "../../lib/bidding";
import { ME, useAuctions } from "./AuctionStore";
import { AuctionCard } from "./AuctionCard";
import { Screen } from "./BottomNav";

export function MyAuctionsScreen() {
  const { now, auctions, bids } = useAuctions();
  const mine = auctions.filter((a) => bids.some((b) => b.auctionId === a.id));
  const active = now === null ? [] : mine.filter((a) => statusOf(a, now) !== "ended");
  const done = now === null ? [] : mine.filter((a) => statusOf(a, now) === "ended");

  return (
    <Screen title="My Auctions">
      {now !== null && mine.length === 0 && (
        <div className="py-16 text-center">
          <p className="font-semibold text-foreground">You haven't bid on anything yet.</p>
          <Link to="/" className="mt-3 inline-block font-bold text-primary underline decoration-2 underline-offset-4">Find an auction</Link>
        </div>
      )}
      {now !== null && active.length > 0 && <Section title="Bidding now" list={active} now={now} />}
      {now !== null && done.length > 0 && (
        <Section title={`Finished · ${done.filter((a) => a.lastBidder === ME).length} won`} list={done} now={now} />
      )}
    </Screen>
  );
}

function Section({ title, list, now }: { title: string; list: ReturnType<typeof useAuctions>["auctions"]; now: number }) {
  const { bids } = useAuctions();
  return (
    <section className="mb-6">
      <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <div className="grid grid-cols-2 gap-3">
        {list.map((a) => (
          <div key={a.id}>
            <AuctionCard a={a} now={now} />
            <p className="mt-1 text-center text-xs text-muted-foreground">{bids.filter((b) => b.auctionId === a.id).length} bids placed</p>
          </div>
        ))}
      </div>
    </section>
  );
}
