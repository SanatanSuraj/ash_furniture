"use client";

import { useSectionProgress } from "./hooks";
import { PhotoBackdrop, PHOTOS } from "./PhotoBackdrop";
import { DustField } from "./SceneFx";
import { FloatingChip, SectionCopy } from "./Shared";

export function SectionLiving() {
  const [ref, p] = useSectionProgress<HTMLElement>();
  const camX = (p - 0.5) * 50;
  const camScale = 1 + Math.abs(p - 0.5) * 0.06;
  return (
    <section
      id="living"
      ref={ref}
      data-screen-label="02 Living — daylight walkthrough"
      className="scene"
      style={{ height: "100vh", minHeight: 760, background: "#0e0a06" }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <PhotoBackdrop src={PHOTOS.living} alt="Living room" focal="65% 50%" zIndex={2} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background:
              "linear-gradient(90deg, rgba(8,5,2,.7) 0%, rgba(8,5,2,.3) 35%, rgba(8,5,2,0) 60%)," +
              "linear-gradient(180deg, rgba(8,5,2,.4) 0%, rgba(8,5,2,0) 30%, rgba(8,5,2,.4) 100%)",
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
            transform: `translateX(${-camX}px) scale(${camScale})`,
            transition: "transform .15s linear",
            transformOrigin: "60% 50%",
          }}
        >
          <defs>
            <linearGradient id="liv-wall" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#d9c7a4" />
              <stop offset=".55" stopColor="#c6ad7d" />
              <stop offset="1" stopColor="#8a6a47" />
            </linearGradient>
            <linearGradient id="liv-floor" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#6e4e2a" />
              <stop offset="1" stopColor="#2a170a" />
            </linearGradient>
            <radialGradient id="liv-sun" cx=".7" cy=".25" r=".6">
              <stop offset="0" stopColor="rgba(255,236,200,.55)" />
              <stop offset="1" stopColor="rgba(255,236,200,0)" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1600" height="640" fill="url(#liv-wall)" />
          {[820, 1100, 1380].map((x) => (
            <g key={x}>
              <path
                d={`M${x} 600 L${x} 200 Q${x + 90} 80 ${x + 180} 200 L${x + 180} 600 Z`}
                fill="#f3d699"
                opacity=".9"
              />
              <path
                d={`M${x} 600 L${x} 200 Q${x + 90} 80 ${x + 180} 200 L${x + 180} 600 Z`}
                fill="none"
                stroke="#3d2918"
                strokeWidth="4"
              />
              <line x1={x + 90} y1="120" x2={x + 90} y2="600" stroke="#3d2918" strokeWidth="3" />
              <line x1={x} y1="380" x2={x + 180} y2="380" stroke="#3d2918" strokeWidth="3" />
            </g>
          ))}
          <polygon points="0,640 1600,640 1600,900 0,900" fill="url(#liv-floor)" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1={i * 120}
              y1="640"
              x2={(i - 1) * 130}
              y2="900"
              stroke="rgba(0,0,0,.25)"
              strokeWidth="1"
            />
          ))}
          <rect x="0" y="0" width="1600" height="900" fill="url(#liv-sun)" />
          {/* Persian rug — pushed right */}
          <polygon points="700,720 1500,720 1580,860 620,860" fill="#7a3a26" opacity=".9" />
          <polygon
            points="700,720 1500,720 1580,860 620,860"
            fill="none"
            stroke="#d9c7a4"
            strokeWidth="2"
            opacity=".55"
          />
          {/* Sofa — shifted right, away from copy column */}
          <g>
            <rect x="820" y="560" width="520" height="120" rx="20" fill="#3d2918" />
            <rect x="820" y="540" width="520" height="40" rx="14" fill="#5a3e23" />
            <rect x="840" y="600" width="180" height="60" rx="10" fill="#d9c7a4" />
            <rect x="1040" y="600" width="180" height="60" rx="10" fill="#d9c7a4" />
            <rect x="1240" y="600" width="160" height="60" rx="10" fill="#e8b865" />
            <rect x="828" y="678" width="10" height="22" fill="#1a0f08" />
            <rect x="1334" y="678" width="10" height="22" fill="#1a0f08" />
          </g>
          {/* Coffee table */}
          <ellipse cx="1080" cy="780" rx="120" ry="20" fill="rgba(0,0,0,.45)" style={{ filter: "blur(6px)" }} />
          <ellipse cx="1080" cy="770" rx="120" ry="22" fill="#e6dcc4" />
          <ellipse cx="1080" cy="770" rx="120" ry="22" fill="none" stroke="rgba(0,0,0,.2)" />
          <rect x="1074" y="772" width="12" height="40" fill="#3d2918" />
          {/* Tall plant left */}
          <g transform="translate(80,360)">
            <rect x="-30" y="200" width="120" height="60" rx="6" fill="#1c1108" />
            {Array.from({ length: 11 }).map((_, i) => {
              const a = -90 + (i - 5) * 16;
              return (
                <ellipse
                  key={i}
                  cx="30"
                  cy="160"
                  rx="14"
                  ry="80"
                  fill="#3d4f30"
                  transform={`rotate(${a} 30 200)`}
                />
              );
            })}
          </g>
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            mixBlendMode: "screen",
            pointerEvents: "none",
            background:
              "radial-gradient(50% 30% at 70% 22%, rgba(255,236,200,.3), transparent 70%)",
          }}
        />

        <DustField density={60} />
        <div className="vignette" />
      </div>

      {/* Foreground copy — scrim panel on the left so it's always legible */}
      <div className="scene-content" style={{ position: "relative", zIndex: 10 }}>
        <SectionCopy
          eyebrow="01 — The Living Room"
          head={
            <>
              A room that holds{" "}
              <span className="ital" style={{ color: "var(--sun-soft)" }}>
                the morning
              </span>{" "}
              in.
            </>
          }
          body="Low walnut tables. Ivory wool. Light that lingers on the floor. Each piece is built to be the quietest thing in the room — then become the thing you can't stop looking at."
          scrim
        />
      </div>

      {/* Floating product chips — over the sofa on the right */}
      <FloatingChip
        top="32%"
        right="6%"
        delay={0.1}
        title="Saanvi Sofa"
        sub="Walnut frame · linen"
        price="₹ 2,40,000"
        swatch="linear-gradient(135deg,#d9c7a4,#6e5430)"
      />
      <FloatingChip
        top="60%"
        right="14%"
        delay={0.25}
        title="Bharat Coffee Table"
        sub="Travertine · brass"
        price="₹ 1,18,000"
        swatch="linear-gradient(135deg,#efe9dd,#bca57a)"
      />
    </section>
  );
}
