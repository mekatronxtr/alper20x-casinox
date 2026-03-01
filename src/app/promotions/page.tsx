import { BackButton } from "@/components/BackButton";
import { PromotionCard } from "@/components/PromotionCard";
import { Shell } from "@/components/Shell";
import { promotions } from "@/lib/promotions";

export default function PromotionsPage() {
  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Promotions
          </div>
          <div className="mt-1 text-sm text-white/60">
            VIP bonus paketleri ve kampanyalar
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {promotions.map((p) => (
          <PromotionCard
            key={p.slug}
            href={`/promotions/${p.slug}`}
            badge={p.badge}
            title={p.title}
            description={p.description}
          />
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-white">Not</div>
        <div className="mt-2 text-sm leading-6 text-white/65">
          Bu sayfa şimdilik yer tutucu. İstersen buraya kampanya şartları, VIP
          seviyeleri, wagering bilgisi ve bonus süreleri gibi detayları ekleyip
          tam bir promosyon merkezine çevirelim.
        </div>
      </div>
    </Shell>
  );
}
