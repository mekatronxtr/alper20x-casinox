"use client";

import { useEffect, useMemo, useState } from "react";

function maskName(name: string) {
  if (name.length <= 2) return `${name[0]}*`;
  return `${name.slice(0, 2)}***`;
}

function formatWin(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function WinnersFeed() {
  const pool = useMemo(
    () => [
      { name: "alper", win: 500 },
      { name: "mehmet", win: 1200 },
      { name: "deniz", win: 740 },
      { name: "mert", win: 2600 },
      { name: "selin", win: 980 },
    ],
    []
  );

  const [items, setItems] = useState(() =>
    Array.from({ length: 6 }, (_, i) => {
      const p = pool[i % pool.length];
      return { id: `${i}-${Date.now()}`, ...p };
    })
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      const p = pool[Math.floor(Math.random() * pool.length)];
      const bump = Math.floor(100 + Math.random() * 2400);
      const next = { id: `${Date.now()}`, name: p.name, win: p.win + bump };

      setItems((prev) => [next, ...prev].slice(0, 7));
    }, 1400);

    return () => window.clearInterval(id);
  }, [pool]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-white">Son Kazananlar</div>
        <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(34,197,94,0.6)]" />
      </div>

      <div className="mt-4 space-y-2">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-3 py-2"
          >
            <div className="text-xs font-semibold text-white/75">
              {maskName(it.name)}
              <span className="text-white/50"> kazandı</span>
            </div>
            <div className="text-xs font-extrabold text-emerald-300 drop-shadow-[0_0_14px_rgba(34,197,94,0.35)]">
              {formatWin(it.win)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
