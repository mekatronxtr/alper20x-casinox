"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import { useToast } from "@/components/ToastProvider";

function HeartIcon(props: { className?: string; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={props.filled ? "currentColor" : "none"}
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M12.001 20s-7.5-4.438-9.5-9.087C1.215 7.94 2.86 5 6.4 5c1.956 0 3.3 1.038 3.95 2.02.65-.982 1.994-2.02 3.95-2.02 3.54 0 5.185 2.94 3.899 5.913C19.501 15.562 12.001 20 12.001 20Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FavoriteButton({ slug }: { slug: string }) {
  const router = useRouter();
  const toast = useToast();
  const { status } = useSession();
  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const res = await fetch(`/api/favorites?slug=${encodeURIComponent(slug)}`);
      if (!res.ok) return;
      const data = (await res.json()) as { isFavorite?: boolean };
      if (!cancelled) setIsFavorite(Boolean(data.isFavorite));
    }

    if (status === "authenticated") {
      load();
    }

    return () => {
      cancelled = true;
    };
  }, [slug, status]);

  async function toggle() {
    if (status !== "authenticated") {
      toast.push({
        title: "Giriş gerekli",
        description: "Favorilere eklemek için giriş yap.",
        variant: "info",
      });
      router.push("/login");
      return;
    }

    setLoading(true);
    const res = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });

    setLoading(false);

    if (!res.ok) {
      toast.push({
        title: "Hata",
        description: "Favori güncellenemedi.",
        variant: "error",
      });
      return;
    }

    const data = (await res.json()) as { isFavorite: boolean };
    setIsFavorite(data.isFavorite);

    toast.push({
      title: data.isFavorite ? "Favorilere eklendi" : "Favorilerden çıkarıldı",
      variant: "success",
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      className={
        isFavorite
          ? "inline-flex items-center gap-2 rounded-full border border-fuchsia-200/25 bg-fuchsia-500/10 px-4 py-2 text-xs font-extrabold text-white shadow-[0_0_28px_rgba(157,78,255,0.18)] hover:border-fuchsia-200/45"
          : "inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
      }
    >
      <HeartIcon className="h-4 w-4" filled={isFavorite} />
      {loading ? "..." : isFavorite ? "Favori" : "Favorile"}
    </button>
  );
}
