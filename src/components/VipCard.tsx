import Link from "next/link";

import type { VipStatus } from "@/lib/vip";

export function VipCard({ vip }: { vip: VipStatus }) {
  const pct = Math.round(vip.progressToNext * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold tracking-wide text-white/60">
            VIP
          </div>
          <div className="mt-1 text-lg font-extrabold text-white">
            {vip.level.name} • Level {vip.level.level}
          </div>
          <div className="mt-1 text-sm text-white/60">Points: {vip.points}</div>
        </div>

        <Link
          href="/promotions"
          className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
        >
          VIP Promos
        </Link>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-white/60">
          <div>
            {vip.nextLevel
              ? `Next: ${vip.nextLevel.name}`
              : "Max VIP reached"}
          </div>
          <div>{vip.nextLevel ? `${pct}%` : "100%"}</div>
        </div>

        <div className="mt-2 h-2 overflow-hidden rounded-full border border-white/10 bg-black/30">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,rgba(0,255,209,0.85),rgba(157,78,255,0.85))]"
            style={{ width: `${pct}%` }}
          />
        </div>

        {vip.nextLevel ? (
          <div className="mt-2 text-xs text-white/55">
            {vip.pointsToNext} points to next level
          </div>
        ) : null}
      </div>

      <div className="mt-4 grid gap-2 text-xs text-white/60 sm:grid-cols-2">
        {vip.level.perks.map((p) => (
          <div
            key={p}
            className="rounded-xl border border-white/10 bg-black/20 px-3 py-2"
          >
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
