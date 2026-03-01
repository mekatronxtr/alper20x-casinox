import type React from "react";

export function FeatureCard({
  title,
  description,
  badge,
}: {
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition will-change-transform hover:-translate-y-0.5 hover:border-white/15">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,255,209,0.35),transparent_70%)] blur-2xl" />
        <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(157,78,255,0.40),transparent_70%)] blur-2xl" />
      </div>

      {badge ? (
        <div className="inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/70">
          {badge}
        </div>
      ) : null}

      <div className="mt-3 text-base font-semibold text-white">{title}</div>
      <div className="mt-2 text-sm leading-6 text-white/60">{description}</div>
    </div>
  );
}
