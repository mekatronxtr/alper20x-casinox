import { BackButton } from "@/components/BackButton";
import { GalleryCard } from "@/components/GalleryCard";
import { Shell } from "@/components/Shell";

export default function LiveCasinoPage() {
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Live Casino
          </div>
          <div className="mt-1 text-sm text-white/60">
            Canlı rulet ve blackjack masaları (görsel yer tutucular)
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GalleryCard
          title="Roulette Royale"
          subtitle="LIVE"
          imageSrc="/game-sweet.svg"
          href="/live"
        />
        <GalleryCard
          title="Neon Blackjack"
          subtitle="LIVE"
          imageSrc="/game-olympus.svg"
          href="/live"
        />
        <GalleryCard
          title="Baccarat VIP"
          subtitle="LIVE"
          imageSrc="/game-olympus.svg"
          href="/live"
        />
        <GalleryCard
          title="Lightning Roulette"
          subtitle="LIVE"
          imageSrc="/game-sweet.svg"
          href="/live"
        />
        <GalleryCard
          title="Texas Hold'em"
          subtitle="LIVE"
          imageSrc="/game-olympus.svg"
          href="/live"
        />
        <GalleryCard
          title="VIP Tables"
          subtitle="LIVE"
          imageSrc="/game-sweet.svg"
          href="/live"
        />
      </div>
    </Shell>
  );
}
