"use client";

import Image from "next/image";
import { useState } from "react";

export function ProfileAvatar({
  alt,
  className,
}: {
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState("/profile.jpg");

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="48px"
      priority
      className={className}
      onError={() => setSrc("/profile.png")}
    />
  );
}
