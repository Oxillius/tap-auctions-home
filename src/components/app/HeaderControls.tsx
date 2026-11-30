import { Coins, Plus } from "lucide-react";

export function IconBtn({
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

export function PointsPill({ points, onAdd }: { points: number; onAdd: () => void }) {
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
