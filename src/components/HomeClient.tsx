"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { FeatureCard } from "@/components/FeatureCard";
import { GameCard } from "@/components/GameCard";
import { JackpotTicker } from "@/components/JackpotTicker";
import { Modal } from "@/components/Modal";
import { NeonButton } from "@/components/NeonButton";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { WinnersFeed } from "@/components/WinnersFeed";
import { instagramUrl } from "@/lib/site";

type Game = {
  key: "sweet" | "olympus";
  title: string;
  subtitle: string;
  imageSrc: string;
  description: string;
};

export function HomeClient() {
  const games = useMemo<Game[]>(
    () => [
      {
        key: "sweet",
        title: "Sweet Bonanza",
        subtitle: "SLOTS",
        imageSrc: "/game-sweet.svg",
        description:
          "Tatlı temalı, yüksek tempolu slot hissi. (Yer tutucu demo içerik)",
      },
      {
        key: "olympus",
        title: "Gates of Olympus",
        subtitle: "SLOTS",
        imageSrc: "/game-olympus.svg",
        description:
          "Mitolojik, yıldırım efektli yüksek volatilite hissi. (Yer tutucu demo içerik)",
      },
    ],
    []
  );

  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [depositOpen, setDepositOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(244,114,182,0.10),0_0_52px_rgba(157,78,255,0.16)] backdrop-blur md:p-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,255,209,0.35),transparent_70%)] blur-2xl" />
          <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(157,78,255,0.34),transparent_70%)] blur-2xl" />
        </div>

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-black/30 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-100 shadow-[0_0_0_1px_rgba(251,191,36,0.12),0_0_26px_rgba(251,191,36,0.10)]">
              <span aria-hidden className="drop-shadow-[0_0_16px_rgba(251,191,36,0.35)]">
                👑
              </span>
              VIP STATUS MATCH
            </div>
            <JackpotTicker />
          </div>

          <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Alper20x-CasinoX
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-white/65 sm:text-base">
            CoinCasino tarzı koyu tema + neon vurgular ile ultra modern bir başlangıç ekranı.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <NeonButton onClick={() => setDepositOpen(true)}>Deposit</NeonButton>
            <NeonButton href="/promotions">Promotions</NeonButton>
            <NeonButton href="/games">Games</NeonButton>
            <a
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 px-5 py-2 text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <FeatureCard
          badge="UP TO $100K"
          title="Weekly Rewards"
          description="Placeholder: Haftalık ödüller, VIP perks ve cashback gibi avantajlar için bölüm."
        />
        <FeatureCard
          badge="INSTANT"
          title="Deposits & Withdrawals"
          description="Placeholder: Ultra hızlı yatırma/çekme deneyimi. Güvenli ve modern ödeme akışları."
        />
        <FeatureCard
          badge="FREE SPINS"
          title="Welcome Bonus"
          description="Placeholder: Karşılama bonusları, free spins ve özel kampanyalar için kart."
        />
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-white">Slots</div>
              <div className="text-xs font-semibold text-white/50">Sweet Bonanza vibe</div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {games.map((g) => (
                <GameCard
                  key={g.key}
                  title={g.title}
                  subtitle={g.subtitle}
                  imageSrc={g.imageSrc}
                  onClick={() => setSelectedGame(g)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold text-white">Live Casino</div>
              <div className="text-xs font-semibold text-white/50">Table games vibe</div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <GameCard
                title="Neon Blackjack"
                subtitle="LIVE"
                imageSrc="/game-olympus.svg"
                onClick={() =>
                  setSelectedGame({
                    key: "olympus",
                    title: "Neon Blackjack",
                    subtitle: "LIVE",
                    imageSrc: "/game-olympus.svg",
                    description:
                      "Canlı masa hissi. Rulet & blackjack temalı yer tutucu içerik.",
                  })
                }
              />
              <GameCard
                title="Roulette Royale"
                subtitle="LIVE"
                imageSrc="/game-sweet.svg"
                onClick={() =>
                  setSelectedGame({
                    key: "sweet",
                    title: "Roulette Royale",
                    subtitle: "LIVE",
                    imageSrc: "/game-sweet.svg",
                    description:
                      "Canlı rulet vibe. (Yer tutucu demo içerik)",
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="text-sm font-semibold text-white">Profil</div>

            <div className="mt-4 flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-[0_0_28px_rgba(157,78,255,0.18)]">
                <ProfileAvatar alt="Instagram profile" className="object-cover" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold text-white">alper.20x</div>
                <a
                  className="truncate text-xs text-white/60 hover:text-white hover:underline"
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {instagramUrl}
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-[11px] font-semibold tracking-wide text-white/60">
                Bio
              </div>
              <div className="mt-2 text-sm font-semibold text-white">
                all eyes are on me
              </div>
              <div className="mt-1 text-xs leading-5 text-white/55">
                profile.jpg gelince avatar otomatik upgrade olur.
              </div>
            </div>
          </div>

          <WinnersFeed />
        </div>
      </section>

      <Modal
        open={selectedGame !== null}
        title={selectedGame?.title}
        onClose={() => setSelectedGame(null)}
      >
        {selectedGame ? (
          <div className="space-y-4">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black/30">
              <Image
                src={selectedGame.imageSrc}
                alt={selectedGame.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
                priority={false}
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.65)_90%)]" />
            </div>
            <div className="text-sm leading-6 text-white/70">
              {selectedGame.description}
            </div>
            <div className="flex gap-3">
              <NeonButton onClick={() => setDepositOpen(true)}>Para Yatır</NeonButton>
              <NeonButton href="/games">Tüm Oyunlar</NeonButton>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal open={depositOpen} title="Kripto ile Para Yatır" onClose={() => setDepositOpen(false)}>
        <div className="space-y-4">
          <div className="text-sm text-white/70">
            Bu bir simülasyon. Aşağıdaki adresler örnektir.
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs font-semibold text-white/70">Bitcoin (BTC)</div>
              <div className="mt-2 break-all font-mono text-xs text-white">
                bc1qexamplealper20xcasinoxbtcaddress000000000
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs font-semibold text-white/70">Tether (USDT - TRC20)</div>
              <div className="mt-2 break-all font-mono text-xs text-white">
                TExampleAlper20xCasinoXUsdtTrc20Address00000
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-300/15 bg-emerald-400/10 p-4 text-xs text-emerald-100/90">
            İpucu: Gerçek entegrasyonda burada QR kod + blockchain explorer linkleri olur.
          </div>
        </div>
      </Modal>
    </>
  );
}
