import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BackButton } from "@/components/BackButton";
import { FavoriteButton } from "@/components/FavoriteButton";
import { NeonButton } from "@/components/NeonButton";
import { Shell } from "@/components/Shell";
import { getGameBySlug } from "@/lib/games";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const g = await prisma.game.findUnique({ where: { slug } });
  if (g) {
    return { title: g.title };
  }
  const demo = getGameBySlug(slug);
  return { title: demo?.title ?? "Game" };
}

export default async function GameDetailPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const db = await prisma.game.findUnique({ where: { slug } });
  const demo = getGameBySlug(slug);

  const game = db
    ? {
        slug: db.slug,
        title: db.title,
        category: db.category,
        provider: db.provider ?? "",
        imageSrc: db.coverUrl,
        description: db.description ?? "",
        rtp: db.rtp ?? 0,
        volatility: db.volatility ?? "",
      }
    : demo;

  if (!game) return notFound();

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            {game.title}
          </div>
          <div className="mt-1 text-sm text-white/60">
            {game.category} • {game.provider}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/games"
            className="hidden rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white sm:inline-flex"
          >
            Back to games
          </Link>
          <BackButton />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-[0_0_0_1px_rgba(244,114,182,0.10),0_0_52px_rgba(157,78,255,0.16)]">
            <Image
              src={game.imageSrc}
              alt={game.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              priority={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.72)_85%)]" />
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="text-sm font-semibold text-white">Açıklama</div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              {game.description}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="text-sm font-semibold text-white">Oyun Bilgisi</div>
            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-[11px] font-semibold tracking-wide text-white/60">
                  RTP
                </div>
                <div className="mt-1 text-sm font-extrabold text-white">
                  {game.rtp.toFixed(2)}%
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-[11px] font-semibold tracking-wide text-white/60">
                  Volatility
                </div>
                <div className="mt-1 text-sm font-extrabold text-white">
                  {game.volatility}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <NeonButton href="/login">Play</NeonButton>
              <NeonButton href="/promotions">Promotions</NeonButton>
              <FavoriteButton slug={game.slug} />
            </div>

            <div className="mt-3 text-xs text-white/50">
              Not: Play CTA şimdilik demo. Sıradaki fazda gerçek oyun embed / launch flow ekleyeceğim.
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
