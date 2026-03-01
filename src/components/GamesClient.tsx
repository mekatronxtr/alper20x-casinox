"use client";

import { useMemo, useState } from "react";

import { GameCard } from "@/components/GameCard";
import type { GameCategory } from "@/lib/games";

type GamesClientItem = {
  slug: string;
  title: string;
  category: GameCategory;
  provider: string;
  imageSrc: string;
};

export function GamesClient({ games }: { games: GamesClientItem[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<GameCategory | "ALL">("ALL");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return games.filter((g) => {
      const okCat = cat === "ALL" ? true : g.category === cat;
      const okQuery = query
        ? g.title.toLowerCase().includes(query) ||
          g.provider.toLowerCase().includes(query)
        : true;
      return okCat && okQuery;
    });
  }, [games, q, cat]);

  return (
    <div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-white/70">Ara</label>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Oyun adı / provider"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-white/70">Kategori</label>
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value as GameCategory | "ALL")}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
            >
              <option value="ALL">All</option>
              <option value="SLOTS">Slots</option>
              <option value="LIVE">Live</option>
            </select>
          </div>
        </div>
        <div className="mt-3 text-xs text-white/50">
          {filtered.length} sonuç
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((g) => (
          <GameCard
            key={g.slug}
            title={g.title}
            subtitle={g.category}
            imageSrc={g.imageSrc}
            href={`/games/${g.slug}`}
          />
        ))}
      </div>
    </div>
  );
}
