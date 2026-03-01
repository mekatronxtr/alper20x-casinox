import Link from "next/link";
import { getServerSession } from "next-auth";

import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";
import { authOptions } from "@/lib/auth";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <Shell>
        <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="text-lg font-extrabold text-white">Giriş gerekli</div>
          <div className="mt-2 text-sm text-white/60">
            Admin panel için giriş yapmalısın.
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

  if (session.user.role !== "ADMIN") {
    return (
      <Shell>
        <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="text-lg font-extrabold text-white">Yetkisiz</div>
          <div className="mt-2 text-sm text-white/60">
            Bu alan sadece admin içindir.
          </div>
          <div className="mt-5">
            <BackButton />
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-white">
            Admin
          </div>
          <div className="mt-1 text-sm text-white/60">
            Oyun/Promosyon/Deposit yönetimi
          </div>
        </div>
        <BackButton />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Link href="/admin/games" className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-white/20 hover:bg-white/10">
          <div className="text-sm font-semibold text-white">Games</div>
          <div className="mt-2 text-sm text-white/60">
            Listele + yeni oyun ekle
          </div>
        </Link>

        <Link href="/admin/promotions" className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-white/20 hover:bg-white/10">
          <div className="text-sm font-semibold text-white">Promotions</div>
          <div className="mt-2 text-sm text-white/60">
            Listele + yeni promo ekle
          </div>
        </Link>

        <Link href="/admin/deposits" className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-white/20 hover:bg-white/10 md:col-span-2">
          <div className="text-sm font-semibold text-white">Deposits</div>
          <div className="mt-2 text-sm text-white/60">
            Deposit history + status yönetimi
          </div>
        </Link>
      </div>
    </Shell>
  );
}
