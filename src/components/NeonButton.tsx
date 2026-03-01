import Link from "next/link";

import type React from "react";

export function NeonButton(
  props:
    | { href: string; children: React.ReactNode; className?: string }
    | {
        onClick?: () => void;
        type?: "button" | "submit";
        children: React.ReactNode;
        className?: string;
        disabled?: boolean;
      }
) {
  const baseClassName =
    "inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_28px_rgba(0,255,209,0.14)] backdrop-blur transition hover:border-white/20 hover:bg-white/10";

  return (
    "href" in props ? (
      <Link
        href={props.href}
        className={`${baseClassName}${props.className ? ` ${props.className}` : ""}`}
      >
        {props.children}
      </Link>
    ) : (
      <button
        type={props.type ?? "button"}
        onClick={props.onClick}
        disabled={props.disabled}
        className={`${baseClassName}${props.disabled ? " opacity-60 pointer-events-none" : ""}${props.className ? ` ${props.className}` : ""}`}
      >
        {props.children}
      </button>
    )
  );
}
