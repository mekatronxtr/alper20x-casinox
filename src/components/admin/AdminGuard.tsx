import Link from "next/link";

import { BackButton } from "@/components/BackButton";
import { Shell } from "@/components/Shell";

export function AdminGuardPage({
  status,
}: {
  status: 401 | 403;
}) {
  if (status === 401) {
    return (
      <Shell>
        <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="text-lg font-extrabold text-white">Giriş gerekli</div>
          <div className="mt-2 text-sm text-white/60">
            Admin paneli görmek için giriş yapmalısın.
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
