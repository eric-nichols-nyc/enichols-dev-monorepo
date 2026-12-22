"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ProjectImageProps = {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
};

// The card and detail view each reserve their own 16:9 frame.
export function ProjectImage({ src, alt, sizes, className }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const url = src?.trim();
  const local = url?.startsWith("/") && !url.startsWith("//");
  const remote = url?.startsWith("https://") && URL.canParse(url);

  if (!url || (!local && !remote) || failedSrc === url) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground"
        data-slot="project-image-fallback"
      >
        <ImageOff className="size-8" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      fill
      onError={() => setFailedSrc(url)}
      sizes={sizes}
      src={url}
    />
  );
}
