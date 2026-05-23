"use client";

import type { CSSProperties } from "react";
import { useReveal } from "./hooks";
import { PHOTOS } from "./PhotoBackdrop";
import { SectionCopy } from "./Shared";

type Span = "lg" | "md" | "sm";

type Tile = {
  id: string;
  label: string;
  tag: string;
  img: number;
  grad: string;
  span: Span;
};

const GALLERY: Tile[] = [
  {
    id: "g1",
    label: "Living · Mumbai villa",
    tag: "Saanvi sofa",
    img: 0,
    grad: "linear-gradient(135deg,#3d2918 0%,#a89478 55%,#f3d699 100%)",
    span: "lg",
  },
  {
    id: "g2",
    label: "Dining · Pune residence",
    tag: "Vihaan table",
    img: 1,
    grad: "linear-gradient(135deg,#1a1108 0%,#5a3e23 55%,#c4a878 100%)",
    span: "md",
  },
  {
    id: "g3",
    label: "Bedroom · Bandra",
    tag: "Aarav bed",
    img: 2,
    grad: "linear-gradient(150deg,#c4b496 0%,#5a4830 70%,#1a1108 100%)",
    span: "md",
  },
  {
    id: "g4",
    label: "Foyer · Alibaug",
    tag: "Mehfil lamp",
    img: 3,
    grad: "linear-gradient(180deg,#0a0604 0%,#5a3e23 55%,#e8b865 100%)",
    span: "sm",
  },
  {
    id: "g5",
    label: "Study · Walkeshwar",
    tag: "Custom desk",
    img: 4,
    grad: "linear-gradient(135deg,#2a170a 0%,#7a5a30 65%,#d9c7a4 100%)",
    span: "sm",
  },
  {
    id: "g6",
    label: "Terrace · Goa",
    tag: "Outdoor collection",
    img: 5,
    grad: "linear-gradient(160deg,#3d2918 0%,#8a6a47 60%,#f6f1e8 100%)",
    span: "lg",
  },
];

const SPAN_STYLES: Record<Span, CSSProperties> = {
  lg: { gridColumn: "span 8", aspectRatio: "16 / 10" },
  md: { gridColumn: "span 4", aspectRatio: "4 / 5" },
  sm: { gridColumn: "span 4", aspectRatio: "1 / 1" },
};

function GalleryCard({ g, i }: { g: Tile; i: number }) {
  const [ref, v] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        ...SPAN_STYLES[g.span],
        position: "relative",
        borderRadius: 22,
        overflow: "hidden",
        background: g.grad,
        border: "1px solid rgba(246,241,232,0.10)",
        boxShadow: "0 40px 100px -40px rgba(0,0,0,0.7)",
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0)" : "translateY(40px)",
        transition: `all 1.2s ${0.1 + i * 0.08}s var(--ease-cine)`,
      }}
    >
      <image-slot
        id={g.id}
        shape="rect"
        src={PHOTOS.gallery[g.img]}
        placeholder={`Drop interior photo · ${g.label}`}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(70% 50% at 50% 80%, rgba(0,0,0,.55), transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg,rgba(0,0,0,.18),transparent 30%,transparent 70%,rgba(0,0,0,.5))",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 24,
          bottom: 22,
          right: 22,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          zIndex: 5,
          pointerEvents: "none",
          gap: 16,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div className="eyebrow" style={{ marginBottom: 6, fontSize: 9.5 }}>
            0{i + 1} · Featured
          </div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: g.span === "lg" ? "clamp(24px,2.8vw,38px)" : "clamp(18px,2vw,24px)",
              color: "var(--ivory)",
              lineHeight: 1.05,
            }}
          >
            {g.label}
          </h3>
        </div>
        <div
          className="glass"
          style={{
            padding: "7px 12px",
            fontSize: 11,
            letterSpacing: ".04em",
            flexShrink: 0,
            color: "var(--sun-soft)",
          }}
        >
          {g.tag}
        </div>
      </div>
    </div>
  );
}

export function SectionGallery() {
  return (
    <section
      id="gallery"
      data-screen-label="06 Gallery — homes lived in"
      style={{
        position: "relative",
        padding: "140px 0 120px",
        background: "#0a0907",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(232,184,101,.06), transparent 70%)",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,72px)",
          position: "relative",
          zIndex: 5,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 40,
            flexWrap: "wrap",
            marginBottom: 56,
          }}
        >
          <SectionCopy
            eyebrow="05 — The Gallery"
            head={
              <>
                Real homes.{" "}
                <span className="ital" style={{ color: "var(--sun-soft)" }}>
                  Real evenings
                </span>
                .
              </>
            }
            body="How the collection sits inside the homes our clients actually live in. Drop your own photos onto any card."
          />
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-ghost" style={{ padding: "10px 18px", fontSize: 12 }}>
              All projects <span className="arrow">→</span>
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: 18,
          }}
        >
          {GALLERY.map((g, i) => (
            <GalleryCard key={g.id} g={g} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
