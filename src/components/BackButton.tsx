"use client";

import { useRouter } from "next/navigation";

import { NeonButton } from "@/components/NeonButton";

export function BackButton() {
  const router = useRouter();

  return (
    <NeonButton
      onClick={() => {
        if (typeof window !== "undefined" && window.history.length > 1) {
          router.back();
          return;
        }

        router.push("/");
      }}
    >
      ← Geri Dön
    </NeonButton>
  );
}
