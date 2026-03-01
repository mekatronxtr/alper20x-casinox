import Link from "next/link";

import { BackButton } from "@/components/BackButton";
import { GamesClient } from "@/components/GamesClient";
import { Shell } from "@/components/Shell";
import { games as demoGames } from "@/lib/games";
import { prisma } from "@/lib/prisma";

export default async function GamesPage() {
  const dbGames = await prisma.game.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: 200,
  });

  const games = (dbGames.length ? dbGames.map((g) => ({
    slug: g.slug,
    title: g.title,
    category: (g.category as "SLOTS" | "LIVE"),
    provider: g.provider ?? "",
    imageSrc: g.coverUrl,
  })) : demoGames);

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Games
          </div>
          <div className="mt-1 text-sm text-white/60">
            Arama + filtre ile tüm oyun kataloğu
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/casino"
            className="hidden rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white sm:inline-flex"
          >
            Gallery
          </Link>
          <BackButton />
        </div>
      </div>

      <div className="mt-6">
        <GamesClient games={games} />
      </div>
    </Shell>
  );
}
