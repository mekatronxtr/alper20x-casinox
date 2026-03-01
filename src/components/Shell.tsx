import Link from "next/link";

import type React from "react";

import { instagramUrl, siteName } from "@/lib/site";
import { MobileDrawer } from "@/components/MobileDrawer";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Shell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="neon-fog min-h-screen bg-[linear-gradient(180deg,#05060a_0%,#070914_55%,#05060a_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl gap-6 px-4 py-6 md:px-6">
        <aside className="hidden w-64 shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:block">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(0,255,209,0.9),rgba(157,78,255,0.55),rgba(0,0,0,0)_70%)] shadow-[0_0_25px_rgba(0,255,209,0.25)]" />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-white">{siteName}</div>
              <div className="text-xs text-white/50">Neon dark UI</div>
            </div>
          </div>

          <nav className="mt-6 space-y-1 text-sm">
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/casino">
              Casino
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/deposit">
              Deposit
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/games">
              Games
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/casino">
              Slots
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/live">
              Live Casino
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/promotions">
              Promotions
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/account">
              Account
            </Link>
            <Link className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white" href="/admin">
              Admin
            </Link>
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs font-semibold tracking-wide text-white/70">Instagram</div>
            <Link href={instagramUrl} target="_blank" className="mt-2 block text-sm font-semibold text-white hover:underline">
              @alper.20x
            </Link>
            <div className="mt-3 text-xs text-white/50">Bio link burada.</div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur md:px-5">
            <div className="flex items-center gap-3">
              <MobileDrawer />
              <div className="text-sm font-semibold text-white">{siteName}</div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href={instagramUrl} target="_blank" className="hidden rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white sm:inline-flex">
                Instagram
              </Link>
              <Link href="/register" className="rounded-full border border-fuchsia-300/25 bg-black/40 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_0_1px_rgba(244,114,182,0.16),0_0_28px_rgba(157,78,255,0.18)] transition hover:border-fuchsia-200/45 hover:bg-black/55 hover:shadow-[0_0_0_1px_rgba(244,114,182,0.22),0_0_38px_rgba(157,78,255,0.28)]">
                Sign up
              </Link>
            </div>
          </header>

          <main className="mt-6 animate-fade-in">{children}</main>
        </div>
      </div>
    </div>
  );
}
