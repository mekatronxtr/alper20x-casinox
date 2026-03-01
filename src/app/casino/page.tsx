import { BackButton } from "@/components/BackButton";
import { GalleryCard } from "@/components/GalleryCard";
import { Shell } from "@/components/Shell";

export default function CasinoPage() {
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Casino
          </div>
          <div className="mt-1 text-sm text-white/60">
            Tüm slot oyunları — neon galeri
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <GalleryCard
          title="Sweet Bonanza"
          subtitle="SLOTS"
          imageSrc="/game-sweet.svg"
          href="/casino"
        />
        <GalleryCard
          title="Gates of Olympus"
          subtitle="SLOTS"
          imageSrc="/game-olympus.svg"
          href="/casino"
        />
        <GalleryCard
          title="Neon Fruits"
          subtitle="SLOTS"
          imageSrc="/game-sweet.svg"
          href="/casino"
        />
        <GalleryCard
          title="Cyber Joker"
          subtitle="SLOTS"
          imageSrc="/game-olympus.svg"
          href="/casino"
        />
        <GalleryCard
          title="Midnight Spins"
          subtitle="SLOTS"
          imageSrc="/game-sweet.svg"
          href="/casino"
        />
        <GalleryCard
          title="VIP Bonus Wheel"
          subtitle="SLOTS"
          imageSrc="/game-olympus.svg"
          href="/casino"
        />
      </div>
    </Shell>
  );
}
