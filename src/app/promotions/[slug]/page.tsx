import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";

import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getPromotionBySlug } from "@/lib/promotions";
import { computeVipStatus } from "@/lib/vip";

export default async function PromotionDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const promo = getPromotionBySlug(params.slug);
  if (!promo) return notFound();

  const session = await getServerSession(authOptions);

  let vipLevel = 0;
  let vipName = "Guest";

  if (session?.user?.id) {
    const agg = await prisma.deposit.aggregate({
      where: { userId: session.user.id, status: "COMPLETED" },
      _sum: { amountUsd: true },
    });

    const points = agg._sum.amountUsd ?? 0;
    const vip = computeVipStatus(points);
    vipLevel = vip.level.level;
    vipName = vip.level.name;
  }

  const unlocked = vipLevel >= promo.requiredVipLevel;

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            {promo.title}
          </div>
          <div className="mt-1 text-sm text-white/60">{promo.badge}</div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/promotions"
            className="hidden rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white sm:inline-flex"
          >
            Back
          </Link>
          <BackButton />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold text-white">Açıklama</div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              {promo.description}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold text-white">Şartlar</div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              {promo.terms}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold text-white">VIP Access</div>
            <div className="mt-2 text-sm text-white/70">
              Required: Level {promo.requiredVipLevel}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="text-xs font-semibold text-white/60">Your VIP</div>
              <div className="mt-1 text-sm font-extrabold text-white">
                {vipName} • Level {vipLevel}
              </div>
            </div>

            {unlocked ? (
              <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-100/90">
                Unlocked. Bu promosyon hesabında aktif edilebilir (demo).
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-amber-300/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-100/90">
                Locked. VIP level yükseltmek için deposit yap.
                <Link href="/deposit" className="ml-2 font-semibold underline">
                  Deposit
                </Link>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="text-sm font-semibold text-white">Not</div>
            <div className="mt-2 text-sm leading-6 text-white/70">
              Bu bir demo promosyon sistemi. Sıradaki adım: admin panelden promo
              CRUD + gerçek koşullar.
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
