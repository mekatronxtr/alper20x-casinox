"use client";

import { useSyncExternalStore } from "react";

let jackpotValue = 12_450_000 + (Date.now() % 350_000);
let jackpotTimer: number | null = null;
const jackpotListeners = new Set<() => void>();

function startJackpot() {
  if (jackpotTimer !== null) return;
  jackpotTimer = window.setInterval(() => {
    jackpotValue = jackpotValue + 37 + Math.floor(Math.random() * 91);
    jackpotListeners.forEach((l) => l());
  }, 140);
}

function stopJackpot() {
  if (jackpotTimer === null) return;
  window.clearInterval(jackpotTimer);
  jackpotTimer = null;
}

function subscribe(listener: () => void) {
  jackpotListeners.add(listener);
  startJackpot();
  return () => {
    jackpotListeners.delete(listener);
    if (jackpotListeners.size === 0) stopJackpot();
  };
}

function getSnapshot() {
  return jackpotValue;
}

function getServerSnapshot() {
  return 12_450_000;
}

function formatUsd(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function JackpotTicker() {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-black/30 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_0_1px_rgba(251,191,36,0.12),0_0_30px_rgba(34,197,94,0.14)]">
      <span className="text-amber-200/90">MEGA JACKPOT</span>
      <span className="text-emerald-300 drop-shadow-[0_0_18px_rgba(34,197,94,0.35)]">
        {formatUsd(value)}
      </span>
    </div>
  );
}
