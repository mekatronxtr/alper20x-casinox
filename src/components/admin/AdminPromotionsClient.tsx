"use client";

import { useState } from "react";

import { NeonButton } from "@/components/NeonButton";
import { useToast } from "@/components/ToastProvider";
import type { Promotion } from "@prisma/client";

type PromotionRow = {
  id: string;
  slug: string;
  title: string;
  badge: string | null;
  description: string;
  requiredVipLevel?: number;
  createdAt: string;
};

export function AdminPromotionsClient({
  initialPromotions,
}: {
  initialPromotions: Promotion[];
}) {
  const toast = useToast();
  const [promos, setPromos] = useState<PromotionRow[]>(
    initialPromotions.map((p) => ({
      ...p,
      createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : new Date(p.createdAt).toISOString(),
    }))
  );

  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredVipLevel, setRequiredVipLevel] = useState(1);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function create() {
    setCreating(true);
    const res = await fetch("/api/admin/promotions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, title, description, requiredVipLevel }),
    });
    setCreating(false);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Promo oluşturulamadı", variant: "error" });
      return;
    }

    const data = (await res.json()) as { promotion: PromotionRow };
    setPromos((prev) => [data.promotion, ...prev]);
    setSlug("");
    setTitle("");
    setDescription("");
    setRequiredVipLevel(1);
    toast.push({ title: "OK", description: "Promo eklendi", variant: "success" });
  }

  async function remove(id: string) {
    setDeletingId(id);
    const res = await fetch("/api/admin/promotions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setDeletingId(null);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Promo silinemedi", variant: "error" });
      return;
    }

    setPromos((prev) => prev.filter((p) => p.id !== id));
    toast.push({ title: "OK", description: "Promo silindi", variant: "success" });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-white">Yeni Promo</div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="slug" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="title" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="description" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={requiredVipLevel} onChange={(e) => setRequiredVipLevel(Number(e.target.value || 1))} placeholder="requiredVipLevel" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
        </div>
        <div className="mt-4">
          <NeonButton onClick={create} disabled={creating}>
            {creating ? "Creating..." : "Create"}
          </NeonButton>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-white">Promotions ({promos.length})</div>
        <div className="mt-4 space-y-3">
          {promos.map((p) => (
            <div key={p.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-extrabold text-white">{p.title}</div>
                <div className="flex items-center gap-3">
                  <div className="text-xs text-white/60">{p.slug}</div>
                  <NeonButton
                    onClick={() => remove(p.id)}
                    disabled={deletingId === p.id}
                    className="border-red-400/20 bg-red-500/10 shadow-none hover:border-red-300/30 hover:bg-red-500/15"
                  >
                    {deletingId === p.id ? "Deleting..." : "Delete"}
                  </NeonButton>
                </div>
              </div>
              <div className="mt-2 text-xs text-white/60">{p.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
