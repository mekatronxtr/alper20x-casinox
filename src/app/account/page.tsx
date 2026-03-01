import Link from "next/link";
import { getServerSession } from "next-auth";

import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";
import { VipCard } from "@/components/VipCard";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeVipStatus } from "@/lib/vip";

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <Shell>
        <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="text-lg font-extrabold text-white">Giriş gerekli</div>
          <div className="mt-2 text-sm text-white/60">
            Bu sayfayı görmek için giriş yapmalısın.
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white hover:border-white/20 hover:bg-white/10"
            >
              Giriş Yap
            </Link>
            <BackButton />
          </div>
        </div>
      </Shell>
    );
  }

  const agg = await prisma.deposit.aggregate({
    where: { userId: session.user.id, status: "COMPLETED" },
    _sum: { amountUsd: true },
  });

  const points = agg._sum.amountUsd ?? 0;
  const vip = computeVipStatus(points);

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Account
          </div>
          <div className="mt-1 text-sm text-white/60">
            Hoş geldin, {session.user.email}
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-3">
          <VipCard vip={vip} />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-xs font-semibold text-white/60">Role</div>
          <div className="mt-2 text-sm font-extrabold text-white">
            {session.user.role}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur md:col-span-2">
          <div className="text-sm font-semibold text-white">Panel</div>
          <div className="mt-2 text-sm text-white/60">
            Burayı sıradaki fazlarda: favoriler, deposit history, VIP progress
            ile dolduracağız.
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/casino"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 px-5 py-2 text-sm font-semibold text-white hover:border-white/20 hover:bg-black/45"
            >
              Casino
            </Link>
            <Link
              href="/promotions"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 px-5 py-2 text-sm font-semibold text-white hover:border-white/20 hover:bg-black/45"
            >
              Promotions
            </Link>
            {session.user.role === "ADMIN" ? (
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-full border border-fuchsia-200/20 bg-black/30 px-5 py-2 text-sm font-extrabold text-white shadow-[0_0_28px_rgba(157,78,255,0.18)] hover:border-fuchsia-200/40"
              >
                Admin Panel
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </Shell>
  );
}
