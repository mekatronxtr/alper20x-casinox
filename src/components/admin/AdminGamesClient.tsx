"use client";

import { useState } from "react";

import { NeonButton } from "@/components/NeonButton";
import { useToast } from "@/components/ToastProvider";
import type { Game } from "@prisma/client";

type GameRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  coverUrl: string;
  provider: string | null;
  featured: boolean;
  createdAt: string;
};

export function AdminGamesClient({ initialGames }: { initialGames: Game[] }) {
  const toast = useToast();
  const [games, setGames] = useState<GameRow[]>(
    initialGames.map((g) => ({
      ...g,
      createdAt: g.createdAt instanceof Date ? g.createdAt.toISOString() : new Date(g.createdAt).toISOString(),
    }))
  );

  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SLOTS");
  const [coverUrl, setCoverUrl] = useState("/game-sweet.svg");
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function create() {
    setCreating(true);
    const res = await fetch("/api/admin/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, title, category, coverUrl }),
    });
    setCreating(false);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Oyun oluşturulamadı", variant: "error" });
      return;
    }

    const data = (await res.json()) as { game: GameRow };
    setGames((prev) => [data.game, ...prev]);
    setSlug("");
    setTitle("");
    toast.push({ title: "OK", description: "Oyun eklendi", variant: "success" });
  }

  async function remove(id: string) {
    setDeletingId(id);
    const res = await fetch("/api/admin/games", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setDeletingId(null);

    if (!res.ok) {
      toast.push({ title: "Hata", description: "Oyun silinemedi", variant: "error" });
      return;
    }

    setGames((prev) => prev.filter((g) => g.id !== id));
    toast.push({ title: "OK", description: "Oyun silindi", variant: "success" });
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-white">Yeni Oyun</div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="slug" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="title" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="category" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
          <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="coverUrl" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none" />
        </div>
        <div className="mt-4">
          <NeonButton onClick={create} disabled={creating}>
            {creating ? "Creating..." : "Create"}
          </NeonButton>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <div className="text-sm font-semibold text-white">Games ({games.length})</div>
        <div className="mt-4 space-y-3">
          {games.map((g) => (
            <div key={g.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-extrabold text-white">{g.title}</div>
                <div className="flex items-center gap-3">
                  <div className="text-xs text-white/60">{g.category}</div>
                  <NeonButton
                    onClick={() => remove(g.id)}
                    disabled={deletingId === g.id}
                    className="border-red-400/20 bg-red-500/10 shadow-none hover:border-red-300/30 hover:bg-red-500/15"
                  >
                    {deletingId === g.id ? "Deleting..." : "Delete"}
                  </NeonButton>
                </div>
              </div>
              <div className="mt-2 break-all text-xs text-white/60">{g.slug}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
