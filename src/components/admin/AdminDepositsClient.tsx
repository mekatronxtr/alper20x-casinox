"use client";

import { useState } from "react";

import { useToast } from "@/components/ToastProvider";
import type { Deposit } from "@prisma/client";

type DepositRow = {
  id: string;
  userId: string;
  currency: string;
  network: string;
  address: string;
  amountUsd: number;
  status: string;
  createdAt: string;
};

const statuses = ["PENDING", "CONFIRMED", "COMPLETED", "FAILED"] as const;

export function AdminDepositsClient({
  initialDeposits,
}: {
  initialDeposits: Deposit[];
}) {
  const toast = useToast();
  const [items, setItems] = useState<DepositRow[]>(
    initialDeposits.map((d) => ({
      ...d,
      createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : new Date(d.createdAt).toISOString(),
    }))
  );

  async function setStatus(id: string, status: string) {
    const res = await fetch("/api/admin/deposits", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Status güncellenemedi", variant: "error" });
      return;
    }

    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
    toast.push({ title: "OK", description: "Status güncellendi", variant: "success" });
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="text-sm font-semibold text-white">Deposits ({items.length})</div>
      <div className="mt-4 space-y-3">
        {items.map((d) => (
          <div key={d.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-semibold text-white/70">
                {d.currency} • {d.network} • ${d.amountUsd}
              </div>
              <select
                value={d.status}
                onChange={(e) => setStatus(d.id, e.target.value)}
                className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs text-white outline-none"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 break-all font-mono text-[11px] text-white/60">{d.address}</div>
            <div className="mt-2 text-[11px] text-white/50">User: {d.userId}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
