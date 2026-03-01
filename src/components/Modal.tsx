"use client";

import type React from "react";

export function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/70"
      />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#070914]/90 shadow-[0_0_0_1px_rgba(244,114,182,0.18),0_0_70px_rgba(157,78,255,0.25)] backdrop-blur">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="truncate text-sm font-extrabold text-white">
              {title ?? ""}
            </div>
            <button
              onClick={onClose}
              className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
            >
              Kapat
            </button>
          </div>

          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
