"use client";

import { useSectionProgress } from "./hooks";
import { PhotoBackdrop, PHOTOS } from "./PhotoBackdrop";
import { DustField } from "./SceneFx";
import { FloatingChip, SectionCopy } from "./Shared";

export function SectionDining() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const dolly = 1 + (p - 0.5) * 0.12;
  const yShift = (0.5 - p) * 24;
  return (
    <section
      id="dining"
      ref={ref}
      data-screen-label="03 Dining — evening"
      className="scene"
      style={{ height: "100vh", minHeight: 760, background: "#0c0805" }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <PhotoBackdrop src={PHOTOS.dining} alt="Dining room" focal="50% 50%" zIndex={2} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background:
              "linear-gradient(90deg, rgba(8,5,2,.7) 0%, rgba(8,5,2,.3) 35%, rgba(8,5,2,0) 60%)," +
              "linear-gradient(180deg, rgba(8,5,2,.5) 0%, rgba(8,5,2,.1) 30%, rgba(8,5,2,.55) 100%)",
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
            transform: `translateY(${yShift}px) scale(${dolly})`,
            transformOrigin: "50% 55%",
            transition: "transform .15s linear",
          }}
        >
          <defs>
            <linearGradient id="din-wall" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#1a1209" />
              <stop offset=".5" stopColor="#2a1c0e" />
              <stop offset="1" stopColor="#0f0a05" />
            </linearGradient>
            <linearGradient id="din-marble" x1="0" x2="1">
              <stop offset="0" stopColor="#3a2b1c" />
              <stop offset=".5" stopColor="#5a4a36" />
              <stop offset="1" stopColor="#3a2b1c" />
            </linearGradient>
            <linearGradient id="din-floor" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3d2918" />
              <stop offset="1" stopColor="#0a0604" />
            </linearGradient>
            <linearGradient id="din-table" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#5a3e23" />
              <stop offset="1" stopColor="#2a170a" />
            </linearGradient>
            <radialGradient id="pendant-glow" cx=".5" cy=".5" r=".5">
              <stop offset="0" stopColor="rgba(243,214,153,.95)" />
              <stop offset=".4" stopColor="rgba(243,214,153,.35)" />
              <stop offset="1" stopColor="rgba(243,214,153,0)" />
            </radialGradient>
            <filter id="din-veins">
              <feTurbulence type="fractalNoise" baseFrequency=".008 .03" numOctaves={2} seed={6} />
              <feColorMatrix values="0 0 0 0 .9  0 0 0 0 .8  0 0 0 0 .6  0 0 0 .22 0" />
            </filter>
          </defs>
          <rect x="0" y="0" width="1600" height="620" fill="url(#din-wall)" />
          <rect x="200" y="60" width="1200" height="560" fill="url(#din-marble)" />
          <rect x="200" y="60" width="1200" height="560" filter="url(#din-veins)" opacity=".7" />
          {Array.from({ length: 30 }).map((_, i) => (
            <line
              key={`a${i}`}
              x1={220 + i * 40}
              y1="60"
              x2={220 + i * 40}
              y2="620"
              stroke="rgba(0,0,0,.35)"
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <line
              key={`b${i}`}
              x1={232 + i * 40}
              y1="60"
              x2={232 + i * 40}
              y2="620"
              stroke="rgba(255,236,200,.08)"
              strokeWidth="1"
            />
          ))}
          <polygon points="0,620 1600,620 1600,900 0,900" fill="url(#din-floor)" />
          <line x1="0" y1="620" x2="1600" y2="620" stroke="rgba(255,200,140,.18)" />

          <polygon points="320,720 1280,720 1420,860 180,860" fill="url(#din-table)" />
          <polygon
            points="320,720 1280,720 1420,860 180,860"
            fill="none"
            stroke="rgba(255,236,200,.18)"
            strokeWidth="1.4"
          />
          <polygon points="660,720 940,720 980,860 620,860" fill="#e8d39a" opacity=".7" />
          {[
            [430, 760],
            [690, 740],
            [940, 740],
            [1180, 760],
            [330, 820],
            [1290, 820],
          ].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx="28" ry="9" fill="#efe9dd" />
              <ellipse cx={x} cy={y} rx="20" ry="6" fill="#d9c7a4" opacity=".6" />
            </g>
          ))}
          {[280, 800, 1320].map((x, i) => (
            <rect
              key={i}
              x={x - 36}
              y={620 + (i === 1 ? 20 : 0)}
              width="72"
              height="120"
              rx="10"
              fill="#1a1108"
            />
          ))}
          {[500, 780, 1060].map((x, i) => (
            <g key={i}>
              <line x1={x} y1="0" x2={x} y2="240" stroke="#1a1108" strokeWidth="2" />
              <path
                d={`M${x - 50} 240 Q${x} 200 ${x + 50} 240 L${x + 36} 320 L${x - 36} 320 Z`}
                fill="#3d2918"
              />
              <ellipse cx={x} cy="318" rx="34" ry="6" fill="#f3d699" />
              <circle cx={x} cy="330" r="200" fill="url(#pendant-glow)" opacity=".7" />
              <polygon
                points={`${x - 32},320 ${x + 32},320 ${x + 200},720 ${x - 200},720`}
                fill={`rgba(243,214,153,${0.18 - i * 0.02})`}
                style={{ mixBlendMode: "screen" }}
              />
            </g>
          ))}
          {[700, 800, 900].map((x, i) => (
            <g key={i}>
              <rect x={x - 4} y="680" width="8" height="40" fill="#efe9dd" />
              <ellipse cx={x} cy="676" rx="3" ry="8" fill="#f3d699" />
              <ellipse
                cx={x}
                cy="668"
                rx="14"
                ry="20"
                fill="rgba(243,214,153,.45)"
                style={{ filter: "blur(6px)" }}
              />
            </g>
          ))}
        </svg>

        <DustField density={50} color="rgba(255,200,140,0.5)" />
        <div className="vignette" />
      </div>

      <div className="scene-content" style={{ position: "relative", zIndex: 10 }}>
        <SectionCopy
          eyebrow="02 — The Dining"
          head={
            <>
              An hour at the table is{" "}
              <span className="ital" style={{ color: "var(--sun-soft)" }}>
                still a thing
              </span>
              .
            </>
          }
          body="Solid walnut, ninety hours of polish per top. Pendant brass with hand-pleated silk. Chairs that hold you for the long dinner — the one with three desserts and no phones."
          scrim
        />
      </div>

      <FloatingChip
        top="22%"
        right="6%"
        delay={0.1}
        title="Vihaan Dining Table"
        sub="Walnut · 320cm · 12 seats"
        price="₹ 4,80,000"
        swatch="linear-gradient(135deg,#5a3e23,#1a0f08)"
      />
      <FloatingChip
        top="68%"
        right="6%"
        delay={0.3}
        title="Roshan Pendant"
        sub="Hand-blown · brass"
        price="₹ 38,000"
        swatch="linear-gradient(135deg,#f3d699,#5a3e23)"
      />
    </section>
  );
}
