"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { instagramUrl, siteName } from "@/lib/site";

function MenuIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MobileDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90 backdrop-blur transition hover:border-white/20 hover:bg-white/10 md:hidden"
        aria-label="Open menu"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      <div
        className={
          open
            ? "fixed inset-0 z-50 md:hidden"
            : "pointer-events-none fixed inset-0 z-50 opacity-0 md:hidden"
        }
        aria-hidden={!open}
      >
        <div
          className={
            open
              ? "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
              : "absolute inset-0 bg-black/70 backdrop-blur-sm opacity-0 transition-opacity"
          }
          onClick={() => setOpen(false)}
        />

        <div
          className={
            open
              ? "absolute left-0 top-0 h-full w-[86%] max-w-xs translate-x-0 border-r border-white/10 bg-[#070914]/90 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_40px_rgba(0,255,209,0.10)] backdrop-blur transition-transform"
              : "absolute left-0 top-0 h-full w-[86%] max-w-xs -translate-x-full border-r border-white/10 bg-[#070914]/90 p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_40px_rgba(0,255,209,0.10)] backdrop-blur transition-transform"
          }
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(0,255,209,0.9),rgba(157,78,255,0.55),rgba(0,0,0,0)_70%)] shadow-[0_0_25px_rgba(0,255,209,0.25)]" />
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">
                  {siteName}
                </div>
                <div className="text-xs text-white/50">Menu</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90 backdrop-blur transition hover:border-white/20 hover:bg-white/10"
              aria-label="Close menu"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-6 space-y-1 text-sm">
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/casino"
              onClick={() => setOpen(false)}
            >
              Casino
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/deposit"
              onClick={() => setOpen(false)}
            >
              Deposit
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/games"
              onClick={() => setOpen(false)}
            >
              Games
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/casino"
              onClick={() => setOpen(false)}
            >
              Slots
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/live"
              onClick={() => setOpen(false)}
            >
              Live Casino
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/promotions"
              onClick={() => setOpen(false)}
            >
              Promotions
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/account"
              onClick={() => setOpen(false)}
            >
              Account
            </Link>
            <Link
              className="block rounded-xl px-3 py-2 text-white/85 hover:bg-white/5 hover:text-white"
              href="/admin"
              onClick={() => setOpen(false)}
            >
              Admin
            </Link>
          </nav>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="text-xs font-semibold tracking-wide text-white/70">
              Instagram
            </div>
            <Link
              href={instagramUrl}
              target="_blank"
              className="mt-2 block text-sm font-semibold text-white hover:underline"
            >
              @alper.20x
            </Link>
            <div className="mt-3 text-xs text-white/50">Bio link burada.</div>
          </div>
        </div>
      </div>
    </>
  );
}
