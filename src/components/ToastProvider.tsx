"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

type ToastVariant = "success" | "error" | "info";

type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
};

type ToastContextValue = {
  push: (toast: Omit<ToastItem, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

function randomId() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<string, number>());

  const push = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = randomId();
    const item: ToastItem = { id, ...toast };
    setToasts((prev) => [item, ...prev].slice(0, 4));

    const t = window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
      timers.current.delete(id);
    }, 3200);

    timers.current.set(id, t);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[60] w-[calc(100%-2rem)] max-w-sm space-y-3">
        {toasts.map((t) => {
          const border =
            t.variant === "success"
              ? "border-emerald-300/20"
              : t.variant === "error"
                ? "border-red-300/20"
                : "border-white/10";

          const bg =
            t.variant === "success"
              ? "bg-emerald-500/10"
              : t.variant === "error"
                ? "bg-red-500/10"
                : "bg-white/5";

          return (
            <div
              key={t.id}
              className={`rounded-2xl border ${border} ${bg} px-4 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_30px_rgba(157,78,255,0.12)] backdrop-blur`}
            >
              <div className="text-xs font-extrabold text-white">
                {t.title}
              </div>
              {t.description ? (
                <div className="mt-1 text-xs text-white/70">
                  {t.description}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
