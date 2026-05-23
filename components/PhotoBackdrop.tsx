"use client";

import { useState } from "react";

// Photo backdrop — places a real interior photo behind a scene with
// graceful degradation back to the underlying SVG illustration if the
// image fails to load.
export function PhotoBackdrop({
  src,
  alt = "",
  zIndex = 2,
  opacity = 1,
  focal = "50% 50%",
}: {
  src: string;
  alt?: string;
  zIndex?: number;
  opacity?: number;
  focal?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    // Using plain <img> (not next/image) — matches the prototype, and the
    // PhotoBackdrop pattern needs onError to fall through to the SVG layer.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: focal,
        zIndex,
        opacity,
        pointerEvents: "none",
        userSelect: "none",
      }}
      loading="lazy"
    />
  );
}

// Curated interior photos — all from Unsplash, warm/luxury aesthetic.
export const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&q=85&auto=format&fit=crop",
  living:
    "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=2000&q=85&auto=format&fit=crop",
  dining:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=85&auto=format&fit=crop",
  bedroom:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=2000&q=85&auto=format&fit=crop",
  showroom:
    "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=2000&q=85&auto=format&fit=crop",
  products: {
    sofa: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1400&q=85&auto=format&fit=crop",
    table:
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=1400&q=85&auto=format&fit=crop",
    bed: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&q=85&auto=format&fit=crop",
    lamp: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1400&q=85&auto=format&fit=crop",
  },
  gallery: [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=1600&q=85&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1600&q=85&auto=format&fit=crop",
  ],
} as const;
