import Link from "next/link";

export function PromotionCard({
  href,
  badge,
  title,
  description,
}: {
  href: string;
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_42px_rgba(157,78,255,0.14)] backdrop-blur transition hover:-translate-y-0.5 hover:border-fuchsia-200/30 hover:bg-white/10"
    >
      <div className="inline-flex items-center rounded-full border border-amber-300/20 bg-black/30 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-100">
        {badge}
      </div>
      <div className="mt-3 text-lg font-extrabold tracking-tight text-white">
        {title}
      </div>
      <div className="mt-2 text-sm leading-6 text-white/65">{description}</div>
      <div className="mt-4 text-xs font-semibold text-white/60 group-hover:text-white">
        Detayları gör
      </div>
    </Link>
  );
}
