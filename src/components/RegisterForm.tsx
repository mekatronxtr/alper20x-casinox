"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

import { NeonButton } from "@/components/NeonButton";
import { useToast } from "@/components/ToastProvider";

export function RegisterForm() {
  const router = useRouter();
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim() ? name.trim() : undefined,
        email,
        password,
      }),
    });

    if (!res.ok) {
      setLoading(false);
      setError("Kayıt başarısız. Email kullanımda olabilir.");
      toast.push({
        title: "Kayıt başarısız",
        description: "Email kullanımda olabilir.",
        variant: "error",
      });
      return;
    }

    const login = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (!login || login.error) {
      toast.push({
        title: "Hesap oluşturuldu",
        description: "Şimdi giriş yap.",
        variant: "success",
      });
      router.push("/login");
      return;
    }

    toast.push({
      title: "Hoş geldin",
      description: "Hesabın hazır.",
      variant: "success",
    });
    router.push("/account");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-white/70">İsim</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
        />
      </div>

      <div>
        <label className="text-xs font-semibold text-white/70">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
        />
      </div>

      <div>
        <label className="text-xs font-semibold text-white/70">Şifre</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          required
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-fuchsia-200/40 focus:ring-2 focus:ring-fuchsia-400/20"
        />
        <div className="mt-2 text-[11px] text-white/50">En az 8 karakter.</div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3">
        <NeonButton type="submit">
          <span className={loading ? "opacity-70" : ""}>
            {loading ? "Oluşturuluyor..." : "Hesap Oluştur"}
          </span>
        </NeonButton>

        <Link
          href="/login"
          className="text-xs font-semibold text-white/60 hover:text-white hover:underline"
        >
          Giriş yap
        </Link>
      </div>
    </form>
  );
}
