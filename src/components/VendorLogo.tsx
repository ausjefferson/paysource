"use client";
import Image from "next/image";
import { useState } from "react";

interface VendorLogoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export default function VendorLogo({ src, alt, size = 32, className }: VendorLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-base font-bold text-brand-600">
        {alt[0]}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className ?? "object-contain"}
      onError={() => setFailed(true)}
    />
  );
}
