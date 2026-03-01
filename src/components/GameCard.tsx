import Image from "next/image";
import Link from "next/link";

export function GameCard({
  title,
  subtitle,
  imageSrc,
  onClick,
  href,
}: {
  title: string;
  subtitle: string;
  imageSrc: string;
  onClick?: () => void;
  href?: string;
}) {
  const className =
    "group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-black/20 text-left backdrop-blur transition will-change-transform hover:-translate-y-0.5 hover:scale-[1.01] hover:border-fuchsia-200/30 hover:shadow-[0_0_0_1px_rgba(244,114,182,0.18),0_0_42px_rgba(157,78,255,0.22)]";

  const Inner = (
    <>
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover"
          priority={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.72)_85%)]" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="text-xs font-semibold tracking-wide text-white/70">{subtitle}</div>
        <div className="mt-1 text-sm font-extrabold tracking-tight text-white drop-shadow-[0_0_18px_rgba(157,78,255,0.22)]">
          {title}
        </div>

        <div className="mt-3 translate-y-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_0_26px_rgba(157,78,255,0.20)]">
            Hemen Oyna
          </div>
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {Inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {Inner}
    </button>
  );
}
