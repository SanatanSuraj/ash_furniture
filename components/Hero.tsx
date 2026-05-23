"use client";

import { PhotoBackdrop, PHOTOS } from "./PhotoBackdrop";
import { Curtain, DustField, ParallaxScene } from "./SceneFx";

function HeroIntroText() {
  return (
    <div
      className="copy-scrim"
      style={{
        position: "relative",
        zIndex: 30,
        maxWidth: 660,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        padding: "40px 44px 44px",
      }}
    >
      <div
        className="eyebrow"
        style={{
          animation: "fade-up .9s .3s var(--ease-cine) both",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span style={{ width: 28, height: 1, background: "rgba(246,241,232,0.5)" }} />
        Mumbai · Est. 1987
      </div>

      <h1
        className="display"
        style={{
          fontSize: "clamp(48px, 6.8vw, 96px)",
          color: "var(--ivory)",
        }}
      >
        <span
          style={{ display: "block", animation: "fade-up 1.1s .55s var(--ease-cine) both" }}
        >
          Crafted for
        </span>
        <span
          style={{ display: "block", animation: "fade-up 1.1s .85s var(--ease-cine) both" }}
        >
          <span className="ital" style={{ color: "var(--sun-soft)" }}>
            elegant
          </span>{" "}
          living.
        </span>
      </h1>

      <p
        className="support"
        style={{
          animation: "fade-up 1s 1.15s var(--ease-cine) both",
          fontSize: 17,
          maxWidth: "52ch",
        }}
      >
        Heirloom-grade furniture, hand-finished in walnut and travertine. Step inside a villa
        where every piece has spent forty years learning how a room should feel.
      </p>

      <div
        style={{
          display: "flex",
          gap: 14,
          flexWrap: "wrap",
          animation: "fade-up 1s 1.4s var(--ease-cine) both",
        }}
      >
        <a className="btn btn-primary" href="#living">
          Explore the collection <span className="arrow">→</span>
        </a>
        <a className="btn btn-ghost" href="#showroom">
          Visit the showroom
        </a>
      </div>
    </div>
  );
}

function VillaScene() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c9b48f" />
          <stop offset=".5" stopColor="#a98c5e" />
          <stop offset="1" stopColor="#6e4e2a" />
        </linearGradient>
        <radialGradient id="floor-sheen" cx=".5" cy="0" r=".9">
          <stop offset="0" stopColor="rgba(255,236,200,0.55)" />
          <stop offset=".6" stopColor="rgba(255,236,200,0.08)" />
          <stop offset="1" stopColor="rgba(255,236,200,0)" />
        </radialGradient>
        <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a2a1a" />
          <stop offset=".6" stopColor="#4b3422" />
          <stop offset="1" stopColor="#2c1d10" />
        </linearGradient>
        <linearGradient id="wall-warm" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(232,184,101,0.0)" />
          <stop offset=".5" stopColor="rgba(232,184,101,0.18)" />
          <stop offset="1" stopColor="rgba(232,184,101,0.0)" />
        </linearGradient>
        <linearGradient id="window-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f6dca0" />
          <stop offset=".4" stopColor="#f0c46c" />
          <stop offset="1" stopColor="#caa05a" />
        </linearGradient>
        <linearGradient id="sofa" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9c7a4" />
          <stop offset=".55" stopColor="#bca57a" />
          <stop offset="1" stopColor="#6e5430" />
        </linearGradient>
        <linearGradient id="sofa-shadow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.55)" />
        </linearGradient>
        <linearGradient id="walnut" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a3a1f" />
          <stop offset="1" stopColor="#2a170a" />
        </linearGradient>
        <radialGradient id="leaf" cx=".4" cy=".3" r=".8">
          <stop offset="0" stopColor="#6a8556" />
          <stop offset="1" stopColor="#2f3d24" />
        </radialGradient>
        <filter id="veins">
          <feTurbulence type="fractalNoise" baseFrequency=".006 .02" numOctaves={2} seed={3} />
          <feColorMatrix values="0 0 0 0 .92  0 0 0 0 .85  0 0 0 0 .72  0 0 0 .18 0" />
        </filter>
        <linearGradient id="topfade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#0a0907" stopOpacity=".65" />
          <stop offset="1" stopColor="#0a0907" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1600" height="640" fill="url(#wall)" />
      <rect x="0" y="0" width="1600" height="640" fill="url(#wall-warm)" opacity=".9" />

      <g opacity=".22" stroke="#2b1c0c" strokeWidth="1.2" fill="none">
        {[120, 280, 440, 1160, 1320, 1480].map((x) => (
          <rect key={x} x={x} y="60" width="60" height="540" rx="2" />
        ))}
      </g>

      <polygon points="0,640 1600,640 1600,900 0,900" fill="url(#floor)" />
      <polygon points="0,640 1600,640 1600,900 0,900" fill="url(#floor-sheen)" />
      <rect x="0" y="640" width="1600" height="260" filter="url(#veins)" opacity=".45" />
      <line x1="0" y1="640" x2="1600" y2="640" stroke="rgba(0,0,0,0.45)" strokeWidth="1.2" />
      <line x1="0" y1="642" x2="1600" y2="642" stroke="rgba(255,236,200,0.25)" strokeWidth="1" />

      <g data-depth="3">
        <rect x="780" y="40" width="640" height="560" fill="url(#window-sky)" rx="6" />
        <g stroke="#1c130a" strokeWidth="6">
          <line x1="780" y1="40" x2="1420" y2="40" />
          <line x1="780" y1="600" x2="1420" y2="600" />
          <line x1="780" y1="40" x2="780" y2="600" />
          <line x1="1420" y1="40" x2="1420" y2="600" />
          <line x1="1100" y1="40" x2="1100" y2="600" />
          <line x1="780" y1="320" x2="1420" y2="320" />
        </g>
        <g opacity=".35">
          <path
            d="M780 470 L880 410 L980 440 L1080 380 L1180 420 L1280 390 L1420 430 L1420 600 L780 600 Z"
            fill="#7a5a30"
          />
        </g>
        <circle cx="1180" cy="220" r="120" fill="#fff3d4" opacity=".7" style={{ filter: "blur(20px)" }} />
        <circle cx="1180" cy="220" r="58" fill="#fff7e0" opacity=".95" />
      </g>

      <ellipse cx="1100" cy="300" rx="900" ry="500" fill="rgba(243,214,153,0.22)" style={{ filter: "blur(30px)" }} />

      <polygon
        points="780,640 1420,640 1620,900 580,900"
        fill="rgba(255,236,200,0.32)"
        style={{ mixBlendMode: "screen" }}
      />
      <polygon
        points="780,640 1420,640 1620,900 580,900"
        fill="rgba(255,224,150,0.18)"
        style={{ mixBlendMode: "screen", filter: "blur(8px)" }}
      />

      <g data-depth="6" transform="translate(120,360)">
        <rect x="-30" y="200" width="120" height="60" rx="6" fill="#1c1108" />
        <rect x="-22" y="195" width="104" height="14" rx="2" fill="#2c1d10" />
        {Array.from({ length: 11 }).map((_, i) => {
          const a = -90 + (i - 5) * 16;
          return (
            <ellipse
              key={i}
              cx="30"
              cy="160"
              rx="14"
              ry="80"
              fill="url(#leaf)"
              transform={`rotate(${a} 30 200)`}
              style={{
                transformOrigin: "30px 200px",
                animation: `leaf-sway ${5 + i * 0.3}s ease-in-out ${i * 0.15}s infinite alternate`,
              }}
            />
          );
        })}
      </g>

      <g data-depth="4" transform="translate(310,300)">
        <rect x="-1.5" y="40" width="3" height="280" fill="#2a1c0e" />
        <ellipse cx="0" cy="330" rx="50" ry="8" fill="#1a1108" />
        <path d="M-40 0 L40 0 L28 70 L-28 70 Z" fill="#e8d39a" />
        <ellipse
          cx="0"
          cy="40"
          rx="120"
          ry="160"
          fill="rgba(243,214,153,0.22)"
          style={{ filter: "blur(20px)" }}
        />
      </g>

      <g data-depth="2" transform="translate(550,500)">
        <ellipse cx="250" cy="200" rx="320" ry="22" fill="rgba(0,0,0,0.4)" style={{ filter: "blur(8px)" }} />
        <rect x="20" y="-10" width="460" height="120" rx="22" fill="url(#sofa)" />
        <rect x="20" y="-10" width="460" height="120" rx="22" fill="url(#sofa-shadow)" opacity=".4" />
        <rect x="0" y="80" width="500" height="100" rx="22" fill="url(#sofa)" />
        <rect x="0" y="80" width="500" height="100" rx="22" fill="url(#sofa-shadow)" opacity=".25" />
        <rect x="-30" y="20" width="60" height="160" rx="22" fill="url(#sofa)" />
        <rect x="470" y="20" width="60" height="160" rx="22" fill="url(#sofa)" />
        <rect x="-10" y="170" width="14" height="32" rx="3" fill="url(#walnut)" />
        <rect x="496" y="170" width="14" height="32" rx="3" fill="url(#walnut)" />
        <line x1="170" y1="80" x2="170" y2="180" stroke="rgba(0,0,0,0.15)" strokeWidth="1.4" />
        <line x1="330" y1="80" x2="330" y2="180" stroke="rgba(0,0,0,0.15)" strokeWidth="1.4" />
        <rect x="50" y="40" width="86" height="64" rx="10" fill="#3d2918" transform="rotate(-6 90 70)" />
        <rect x="380" y="40" width="78" height="62" rx="10" fill="#e8b865" transform="rotate(5 420 70)" />
        <rect
          x="0"
          y="80"
          width="500"
          height="100"
          rx="22"
          fill="none"
          stroke="rgba(255,236,200,0.5)"
          strokeWidth="1.4"
        />
      </g>

      <g data-depth="3" transform="translate(720,690)">
        <ellipse cx="80" cy="48" rx="120" ry="8" fill="rgba(0,0,0,0.5)" style={{ filter: "blur(5px)" }} />
        <rect x="-10" y="0" width="180" height="46" rx="6" fill="url(#walnut)" />
        <rect x="-10" y="0" width="180" height="8" rx="3" fill="#7c5430" />
        <rect x="0" y="42" width="6" height="22" fill="#1a0f08" />
        <rect x="154" y="42" width="6" height="22" fill="#1a0f08" />
        <rect x="-10" y="0" width="180" height="8" rx="3" fill="url(#wall-warm)" />
        <rect x="20" y="-8" width="42" height="10" rx="1" fill="#e8d39a" />
        <ellipse cx="120" cy="-2" rx="14" ry="4" fill="#2a1c0e" />
        <path d="M108 -2 Q108 -30 120 -34 Q132 -30 132 -2 Z" fill="#3d2918" />
      </g>

      <rect x="0" y="0" width="1600" height="120" fill="url(#topfade)" />
    </svg>
  );
}

function FloatingProductCard() {
  return (
    <div
      style={{
        position: "absolute",
        right: "8%",
        top: "62%",
        zIndex: 25,
        animation: "float-card 6s ease-in-out infinite alternate, fade-up 1.2s 1.8s var(--ease-cine) both",
      }}
      data-depth="5"
    >
      <div
        className="glass"
        style={{
          padding: "14px 18px",
          display: "flex",
          gap: 14,
          alignItems: "center",
          minWidth: 240,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: "linear-gradient(135deg,#d9c7a4,#6e5430)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,.2)",
          }}
        />
        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              color: "rgba(246,241,232,.55)",
            }}
          >
            In view
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 19,
              color: "var(--ivory)",
              letterSpacing: ".01em",
            }}
          >
            The Saanvi sofa
          </div>
          <div style={{ fontSize: 11.5, color: "rgba(246,241,232,.6)", marginTop: 2 }}>
            Walnut · travertine · linen
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollCue() {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 25,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        animation: "fade-up 1.2s 2s var(--ease-cine) both",
        color: "rgba(246,241,232,.55)",
        fontSize: 10.5,
        letterSpacing: ".32em",
        textTransform: "uppercase",
      }}
    >
      <span>Scroll to enter</span>
      <div
        style={{
          width: 1,
          height: 36,
          background: "linear-gradient(180deg,var(--ivory),transparent)",
          animation: "cue 2s ease-in-out infinite",
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="scene scene-full" data-screen-label="01 Hero — Villa interior">
      {/* Real photo backdrop with SVG fallback below */}
      <PhotoBackdrop src={PHOTOS.hero} alt="Luxury villa living room" focal="60% 50%" zIndex={2} />
      {/* Warm color grade */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          pointerEvents: "none",
          background:
            "radial-gradient(70% 50% at 70% 30%, rgba(243,214,153,.18), transparent 60%)," +
            "linear-gradient(180deg, rgba(8,5,2,.35) 0%, rgba(8,5,2,.1) 30%, rgba(8,5,2,.6) 100%)",
        }}
      />

      {/* SVG scene as fallback layer below the photo */}
      <ParallaxScene strength={18}>
        <VillaScene />
      </ParallaxScene>

      {/* Curtains, kept subtle over the photo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          opacity: 0.5,
        }}
      >
        <Curtain side="left" />
        <Curtain side="right" />
      </div>

      <div className="scene-canvas" style={{ overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "8%",
            width: "60%",
            height: "150%",
            background:
              "linear-gradient(110deg, transparent 30%, rgba(243,214,153,.0) 40%, rgba(243,214,153,.20) 48%, rgba(243,214,153,.04) 60%, transparent 70%)",
            filter: "blur(6px)",
            mixBlendMode: "screen",
            animation: "shaft 9s ease-in-out infinite alternate",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "20%",
            width: "44%",
            height: "150%",
            background:
              "linear-gradient(118deg, transparent 38%, rgba(255,236,200,.0) 44%, rgba(255,236,200,.14) 49%, rgba(255,236,200,.03) 56%, transparent 64%)",
            filter: "blur(8px)",
            mixBlendMode: "screen",
            animation: "shaft 12s ease-in-out infinite alternate-reverse",
          }}
        />
      </div>

      <DustField density={80} />

      <div className="vignette" />

      <div
        className="scene-content"
        style={{ justifyContent: "center", paddingTop: 80, paddingBottom: 60 }}
      >
        <HeroIntroText />
      </div>

      <FloatingProductCard />
      <ScrollCue />
    </section>
  );
}
