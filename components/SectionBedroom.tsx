"use client";

import { useSectionProgress } from "./hooks";
import { PhotoBackdrop, PHOTOS } from "./PhotoBackdrop";
import { DustField } from "./SceneFx";
import { FloatingChip, SectionCopy } from "./Shared";

export function SectionBedroom() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const panX = (p - 0.5) * 60;
  return (
    <section
      id="bedroom"
      ref={ref}
      data-screen-label="04 Bedroom — quiet morning"
      className="scene"
      style={{ height: "100vh", minHeight: 760, background: "#1c150c" }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <PhotoBackdrop src={PHOTOS.bedroom} alt="Bedroom" focal="40% 50%" zIndex={2} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background:
              "linear-gradient(270deg, rgba(8,5,2,.7) 0%, rgba(8,5,2,.3) 35%, rgba(8,5,2,0) 60%)," +
              "linear-gradient(180deg, rgba(8,5,2,.4) 0%, rgba(8,5,2,.1) 40%, rgba(8,5,2,.5) 100%)",
          }}
        />
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: `translateX(${panX}px) scale(1.04)`,
            transition: "transform .15s linear",
          }}
        >
          <defs>
            <linearGradient id="bed-wall" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#c4b496" />
              <stop offset=".5" stopColor="#a89478" />
              <stop offset="1" stopColor="#5a4830" />
            </linearGradient>
            <linearGradient id="bed-floor" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5a3e23" />
              <stop offset="1" stopColor="#1a0f08" />
            </linearGradient>
            <linearGradient id="linen" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#f6f1e8" />
              <stop offset="1" stopColor="#c4b496" />
            </linearGradient>
            <linearGradient id="headboard" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#a89478" />
              <stop offset="1" stopColor="#5a4830" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1600" height="640" fill="url(#bed-wall)" />
          <rect x="80" y="80" width="280" height="540" fill="#f3e6c2" opacity=".65" />
          <rect x="80" y="80" width="280" height="540" fill="none" stroke="#3d2918" strokeWidth="3" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={80 + i * 20}
              y="80"
              width="14"
              height="540"
              fill="#f6f1e8"
              opacity=".25"
            />
          ))}
          {/* Bed centered-left so copy on right has clean dark background */}
          <polygon points="0,640 1600,640 1600,900 0,900" fill="url(#bed-floor)" />
          <rect x="200" y="700" width="1000" height="180" fill="#7a5a30" opacity=".5" />
          <rect x="240" y="540" width="780" height="200" rx="6" fill="#3d2918" />
          <rect x="260" y="380" width="740" height="200" rx="12" fill="url(#headboard)" />
          <path d="M260 600 L1000 600 L1040 740 L220 740 Z" fill="url(#linen)" />
          <path
            d="M260 660 Q630 640 1000 670 L1000 740 L260 740 Z"
            fill="rgba(61,41,24,.18)"
          />
          <rect x="300" y="500" width="220" height="100" rx="14" fill="#f6f1e8" />
          <rect x="540" y="500" width="220" height="100" rx="14" fill="#f6f1e8" />
          <rect x="780" y="500" width="180" height="76" rx="12" fill="#d9c7a4" />
          <path d="M320 700 L680 700 L700 740 L300 740 Z" fill="#8a6a47" opacity=".85" />
          <rect x="1060" y="600" width="180" height="160" fill="#3d2918" />
          <line x1="1060" y1="660" x2="1240" y2="660" stroke="#1a0f08" />
          <rect x="1146" y="500" width="6" height="100" fill="#2a1c0e" />
          <path d="M1116 500 L1182 500 L1170 470 L1128 470 Z" fill="#e8d39a" />
          <ellipse
            cx="1149"
            cy="500"
            rx="110"
            ry="140"
            fill="rgba(243,214,153,.18)"
            style={{ filter: "blur(20px)" }}
          />
          <rect x="1090" y="592" width="60" height="10" rx="1" fill="#7a5a30" />
          <polygon
            points="80,80 360,80 540,620 -40,620"
            fill="rgba(255,236,200,.18)"
            style={{ mixBlendMode: "screen" }}
          />
          <polygon
            points="80,80 360,80 540,620 -40,620"
            fill="rgba(255,236,200,.1)"
            style={{ mixBlendMode: "screen", filter: "blur(8px)" }}
          />
          {/* Right side dark — gives space for copy scrim */}
          <rect x="1300" y="0" width="300" height="900" fill="#1a1108" opacity=".6" />
        </svg>

        <DustField density={50} color="rgba(243,214,153,0.4)" />
        <div className="vignette" />
      </div>

      <div
        className="scene-content"
        style={{ position: "relative", zIndex: 10, alignItems: "flex-end" }}
      >
        <SectionCopy
          eyebrow="03 — The Bedroom"
          head={
            <>
              Where the day begins{" "}
              <span className="ital" style={{ color: "var(--sun-soft)" }}>
                slowly
              </span>
              .
            </>
          }
          body="Linen so soft you forget it. A headboard upholstered in raw silk. Walnut night-stands that hold a book and a glass of water — and that is all that should ever be on a night-stand."
          align="end"
          scrim
        />
      </div>

      <FloatingChip
        top="24%"
        left="6%"
        delay={0.1}
        title="Aarav Platform Bed"
        sub="King · raw silk headboard"
        price="₹ 3,20,000"
        swatch="linear-gradient(135deg,#a89478,#3d2918)"
      />
    </section>
  );
}
