import type React from "react";

export function Skeleton({
  className,
}: {
  className: string;
}) {
  return (
    <div
      className={`skeleton rounded-2xl border border-white/10 bg-white/5 ${className}`}
    />
  );
}
