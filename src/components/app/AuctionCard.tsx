import amazon from "../../assets/giftcards/amazon.jpg";
import starbucks from "../../assets/giftcards/starbucks.jpg";
import target from "../../assets/giftcards/target.jpg";
import apple from "../../assets/giftcards/apple.jpg";
import netflix from "../../assets/giftcards/netflix.jpg";
import doordash from "../../assets/giftcards/doordash.jpg";

const PHOTOS: Record<string, string> = { Amazon: amazon, Starbucks: starbucks, Target: target, Apple: apple, Netflix: netflix, DoorDash: doordash };
import { formatCountdown, isFinalMinute } from "../../lib/countdown";
import { statusOf, BID_COST, type Auction } from "../../lib/bidding";
import { ME, useAuctions } from "./AuctionStore";

export function AuctionCard({ a, now, showBid = true }: { a: Auction; now: number; showBid?: boolean }) {
  const { bid } = useAuctions();
  const status = statusOf(a, now);
  const upcoming = status === "upcoming";
  const ended = status === "ended";
  const left = a.endsAt - now;
  const urgent = status === "live" && isFinalMinute(left);
  const leading = a.lastBidder === ME;

  return (
    <article className="flex flex-col rounded-2xl border border-border bg-card p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-bold uppercase tracking-wider text-muted-foreground">{a.brand}</span>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${upcoming ? "bg-secondary text-secondary-foreground" : ended ? "bg-muted text-muted-foreground" : "bg-accent text-accent-foreground"}`}>
          {upcoming ? "Soon" : ended ? (leading ? "Won" : "Ended") : "Live"}
        </span>
      </div>
      {PHOTOS[a.brand] && (
        <div className="mt-2 aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
          <img src={PHOTOS[a.brand]} alt={`${a.name} photo`} width={944} height={704} loading="lazy" className="size-full object-cover" />
        </div>
      )}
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
        {leading && !upcoming && <p className="text-xs font-semibold text-primary">{ended ? "You won this!" : "You're the top bidder"}</p>}
      </div>
      {showBid && <button
        type="button"
        disabled={ended || upcoming}
        onClick={() => bid(a.id)}
        className="mt-3 rounded-full bg-primary py-2 text-sm font-bold text-primary-foreground active:scale-95 disabled:bg-muted disabled:text-muted-foreground"
      >
        {upcoming ? "Upcoming" : ended ? "Closed" : `Tap to bid · ${BID_COST} pt`}
      </button>}
    </article>
  );
}
