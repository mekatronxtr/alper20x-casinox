"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { NeonButton } from "@/components/NeonButton";
import { Skeleton } from "@/components/Skeleton";
import { useToast } from "@/components/ToastProvider";
import {
  getDepositAddress,
  getNetworksForCurrency,
  type DepositCurrency,
  type DepositNetwork,
} from "@/lib/deposit";

type DepositItem = {
  id: string;
  currency: string;
  network: string;
  address: string;
  amountUsd: number;
  status: string;
  createdAt: string;
};

export function DepositClient() {
  const toast = useToast();
  const { status } = useSession();

  const [currency, setCurrency] = useState<DepositCurrency>("BTC");
  const networks = useMemo(() => getNetworksForCurrency(currency), [currency]);
  const [network, setNetwork] = useState<DepositNetwork>(networks[0] ?? "BTC");
  const [amountUsd, setAmountUsd] = useState(50);

  useEffect(() => {
    const next = networks[0] ?? "BTC";
    setNetwork(next);
  }, [networks]);

  const address = useMemo(
    () => getDepositAddress(currency, network) ?? "",
    [currency, network]
  );

  const [creating, setCreating] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [history, setHistory] = useState<DepositItem[]>([]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      toast.push({ title: "Kopyalandı", description: "Adres panoya kopyalandı.", variant: "success" });
    } catch {
      toast.push({ title: "Kopyalanamadı", description: "Tarayıcı izinlerini kontrol et.", variant: "error" });
    }
  }

  async function refreshHistory() {
    if (status !== "authenticated") return;

    setLoadingHistory(true);
    const res = await fetch("/api/deposits");
    setLoadingHistory(false);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Deposit geçmişi alınamadı.", variant: "error" });
      return;
    }

    const data = (await res.json()) as { deposits: DepositItem[] };
    setHistory(data.deposits);
  }

  useEffect(() => {
    refreshHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  async function createDeposit() {
    if (status !== "authenticated") {
      toast.push({ title: "Giriş gerekli", description: "Deposit için giriş yap.", variant: "info" });
      return;
    }

    setCreating(true);
    const res = await fetch("/api/deposits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currency, network, amountUsd }),
    });
    setCreating(false);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Deposit oluşturulamadı.", variant: "error" });
      return;
    }

    const data = (await res.json()) as { deposit: { id: string } };

    toast.push({ title: "Deposit oluşturuldu", description: "İşlem PENDING olarak kaydedildi.", variant: "success" });
    await refreshHistory();

    const id = data.deposit.id;

    window.setTimeout(async () => {
      await fetch(`/api/deposits/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "CONFIRMED" }),
      });
      await refreshHistory();
    }, 1800);

    window.setTimeout(async () => {
      await fetch(`/api/deposits/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "COMPLETED" }),
      });
      await refreshHistory();
    }, 4200);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3 space-y-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="text-sm font-semibold text-white">Deposit</div>
          <div className="mt-2 text-sm text-white/60">
            Bu bir simülasyon. Gerçek entegrasyonda burada blockchain watcher ve on-chain doğrulama olur.
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-white/70">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as DepositCurrency)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
              >
                <option value="BTC">BTC</option>
                <option value="USDT">USDT</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/70">Network</label>
              <select
                value={network}
                onChange={(e) => setNetwork(e.target.value as DepositNetwork)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
              >
                {networks.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/70">Amount (USD)</label>
              <input
                value={amountUsd}
                onChange={(e) => setAmountUsd(Number(e.target.value))}
                type="number"
                min={10}
                max={250000}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
              />
            </div>
          </div>

          <div className="mt-5 rounded-3xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white/60">Deposit Address</div>
                <div className="mt-2 break-all font-mono text-xs text-white">
                  {address}
                </div>
              </div>
              <button
                type="button"
                onClick={copyAddress}
                className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
              >
                Copy
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-xs font-semibold text-white/60">QR</div>
                <div className="mt-3 flex aspect-square w-full items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-[11px] text-white/50">
                  QR Placeholder
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="text-xs font-semibold text-white/60">Rules</div>
                <div className="mt-3 space-y-2 text-xs text-white/60">
                  <div>Network seçimini yanlış yapma.</div>
                  <div>Minimum: $10</div>
                  <div>Onay süresi: simülasyon</div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              {status !== "authenticated" ? (
                <div className="rounded-2xl border border-amber-300/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-100/90">
                  Deposit history için giriş yap.
                  <Link href="/login" className="ml-2 font-semibold underline">
                    Login
                  </Link>
                </div>
              ) : (
                <NeonButton onClick={createDeposit}>
                  {creating ? "Oluşturuluyor..." : "Deposit Oluştur"}
                </NeonButton>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-white">History</div>
            <button
              type="button"
              onClick={refreshHistory}
              className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
              disabled={loadingHistory || status !== "authenticated"}
            >
              Refresh
            </button>
          </div>

          {status !== "authenticated" ? (
            <div className="mt-3 text-sm text-white/60">Giriş yapınca görünür.</div>
          ) : loadingHistory ? (
            <div className="mt-4 space-y-3">
              <Skeleton className="h-14" />
              <Skeleton className="h-14" />
              <Skeleton className="h-14" />
            </div>
          ) : history.length === 0 ? (
            <div className="mt-3 text-sm text-white/60">Henüz deposit yok.</div>
          ) : (
            <div className="mt-4 space-y-3">
              {history.map((d) => (
                <div
                  key={d.id}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs font-semibold text-white/70">
                      {d.currency} • {d.network}
                    </div>
                    <div className="text-[11px] font-extrabold text-white">
                      {d.status}
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-white/60">${d.amountUsd}</div>
                  <div className="mt-2 break-all font-mono text-[11px] text-white/60">
                    {d.address}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
