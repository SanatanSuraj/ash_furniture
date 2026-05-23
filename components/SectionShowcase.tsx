"use client";

import { useEffect, useRef, useState } from "react";
import { PHOTOS } from "./PhotoBackdrop";
import { SectionCopy } from "./Shared";

type Piece = {
  id: string;
  name: string;
  sub: string;
  price: string;
  materials: string;
  dims: string;
  finish: string;
  photo: string;
};

const PIECES: Piece[] = [
  {
    id: "saanvi",
    name: "Saanvi Sofa",
    sub: "Walnut frame · linen weave",
    price: "₹ 2,40,000",
    materials: "Walnut · Linen · Brass",
    dims: "240 × 95 × 78 cm",
    finish: "Hand-rubbed walnut, raw linen, antiqued brass feet",
    photo: PHOTOS.products.sofa,
  },
  {
    id: "vihaan",
    name: "Vihaan Dining Table",
    sub: "Solid walnut · 12 seats",
    price: "₹ 4,80,000",
    materials: "Solid walnut · Travertine inlay",
    dims: "320 × 110 × 76 cm",
    finish: "Twelve coats of oil, ninety hours of polish",
    photo: PHOTOS.products.table,
  },
  {
    id: "aarav",
    name: "Aarav Platform Bed",
    sub: "Raw-silk headboard",
    price: "₹ 3,20,000",
    materials: "Walnut · Raw silk · Goose down",
    dims: "200 × 220 × 110 cm",
    finish: "Hand-tufted headboard, silk from Kanchipuram looms",
    photo: PHOTOS.products.bed,
  },
  {
    id: "mehfil",
    name: "Mehfil Floor Lamp",
    sub: "Hand-pleated silk shade",
    price: "₹ 64,000",
    materials: "Brass · Silk · Marble base",
    dims: "Ø42 × 165 cm",
    finish: "Solid brass, 64 silk pleats, Makrana marble base",
    photo: PHOTOS.products.lamp,
  },
];

// Real product photo with drag-to-tilt parallax — rot in radians maps to yaw
function ProductPhoto({ src, rot, alt = "" }: { src: string; rot: number; alt?: string }) {
  const [failed, setFailed] = useState(false);
  const yaw = rot * 22;
  const skew = Math.sin(rot) * 4;
  const hl = (Math.cos(rot) + 1) / 2;
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: 1200,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "82%",
          maxWidth: 580,
          aspectRatio: "5 / 3.4",
          transformStyle: "preserve-3d",
          transform: `rotateY(${yaw}deg) skewX(${skew}deg)`,
          transition: "transform .12s linear",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow:
            "0 50px 80px -30px rgba(0,0,0,.8), 0 0 0 1px rgba(246,241,232,.06)",
          background: "linear-gradient(135deg,#3a2818,#1a0f08)",
        }}
      >
        {!failed ? (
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
              objectPosition: "50% 55%",
              userSelect: "none",
              pointerEvents: "none",
            }}
            draggable={false}
          />
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(246,241,232,.45)",
              fontSize: 12,
              letterSpacing: ".18em",
            }}
          >
            PHOTO UNAVAILABLE
          </div>
        )}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(${90 + yaw}deg, rgba(255,236,200,${0.25 * hl}) 0%, transparent 45%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(${90 + yaw}deg, transparent 55%, rgba(0,0,0,${0.35 * hl}) 100%)`,
            pointerEvents: "none",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "8%",
          transform: `translateX(calc(-50% + ${yaw}px))`,
          width: "60%",
          height: 18,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,.5), transparent 70%)",
          filter: "blur(8px)",
        }}
      />
    </div>
  );
}

function DetailRow({ k, v }: { k: string; v: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 13 }}>
      <span style={{ color: "rgba(246,241,232,0.5)", letterSpacing: ".04em" }}>{k}</span>
      <span style={{ color: "var(--ivory)", textAlign: "right" }}>{v}</span>
    </div>
  );
}

export function SectionShowcase() {
  const [idx, setIdx] = useState(0);
  const [rot, setRot] = useState(0.3);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const piece = PIECES[idx];

  useEffect(() => {
    let raf = 0;
    if (!dragging.current) {
      const start = performance.now();
      const base = rot;
      const tick = (t: number) => {
        if (dragging.current) return;
        setRot(base + Math.sin((t - start) * 0.0004) * 0.15);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const onDown = (e: React.MouseEvent | React.TouchEvent) => {
    dragging.current = true;
    const x =
      "clientX" in e ? (e as React.MouseEvent).clientX : (e as React.TouchEvent).touches[0]?.clientX || 0;
    lastX.current = x;
  };
  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragging.current) return;
    const x =
      "clientX" in e ? (e as React.MouseEvent).clientX : (e as React.TouchEvent).touches[0]?.clientX || 0;
    const dx = x - lastX.current;
    lastX.current = x;
    setRot((r) => Math.max(-1.1, Math.min(1.1, r + dx * 0.006)));
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <section
      id="showcase"
      data-screen-label="05 Showcase — drag to examine"
      style={{ position: "relative", padding: "140px 0 160px", background: "#0a0907" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(40% 50% at 50% 40%, rgba(232,184,101,.15), transparent 70%)",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,72px)",
          position: "relative",
        }}
      >
        <div style={{ marginBottom: 70 }}>
          <SectionCopy
            eyebrow="04 — The Pieces"
            head={
              <>
                Drag. Examine.{" "}
                <span className="ital" style={{ color: "var(--sun-soft)" }}>
                  Live with it
                </span>
                .
              </>
            }
            body="Twelve pieces in the new collection. Each is built to be passed down — solid joinery, natural materials, finishes that age into something more interesting than they started."
          />
        </div>

        <div
          className="showcase-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(200px,240px) minmax(0,1fr) minmax(240px,320px)",
            gap: 36,
            alignItems: "stretch",
            minHeight: 520,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PIECES.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setIdx(i)}
                style={{
                  textAlign: "left",
                  padding: "16px 18px",
                  borderRadius: 14,
                  background: i === idx ? "rgba(232,184,101,0.1)" : "transparent",
                  border: `1px solid ${
                    i === idx ? "rgba(232,184,101,0.4)" : "rgba(246,241,232,0.08)"
                  }`,
                  color: i === idx ? "var(--ivory)" : "rgba(246,241,232,0.6)",
                  transition: "all .35s var(--ease-cine)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: ".24em",
                    textTransform: "uppercase",
                    opacity: 0.55,
                  }}
                >
                  0{i + 1}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 19 }}>{p.name}</div>
                <div style={{ fontSize: 11.5, opacity: 0.7 }}>{p.sub}</div>
              </button>
            ))}
            <div
              style={{
                marginTop: 14,
                padding: "16px 18px",
                borderRadius: 14,
                border: "1px dashed rgba(246,241,232,0.18)",
                color: "rgba(246,241,232,.5)",
                fontSize: 12,
              }}
            >
              Twelve more pieces in the catalogue. Visit the showroom to see the full collection.
            </div>
          </div>

          <div
            onMouseDown={onDown}
            onMouseMove={onMove}
            onMouseUp={onUp}
            onMouseLeave={onUp}
            onTouchStart={onDown}
            onTouchMove={onMove}
            onTouchEnd={onUp}
            style={{
              position: "relative",
              borderRadius: 28,
              background: "radial-gradient(60% 60% at 50% 60%, #1a1109 0%, #050402 80%)",
              border: "1px solid rgba(246,241,232,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: dragging.current ? "grabbing" : "grab",
              overflow: "hidden",
              boxShadow: "inset 0 0 0 1px rgba(255,236,200,0.04)",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 40,
                left: "50%",
                transform: "translateX(-50%)",
                width: "70%",
                height: 16,
                borderRadius: 999,
                background:
                  "radial-gradient(50% 100% at 50% 0%, rgba(232,184,101,.4), transparent 70%)",
                filter: "blur(3px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -120,
                left: "50%",
                transform: "translateX(-50%)",
                width: 360,
                height: 360,
                borderRadius: "50%",
                background:
                  "radial-gradient(50% 50% at 50% 50%, rgba(243,214,153,.5), transparent 70%)",
                filter: "blur(20px)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: 360,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ProductPhoto src={piece.photo} rot={rot} alt={piece.name} />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 18,
                left: 18,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(20,14,8,0.55)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(246,241,232,0.12)",
                fontSize: 11,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "rgba(246,241,232,.65)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8 L6 5 M3 8 L6 11 M13 8 L10 5 M13 8 L10 11 M3 8 L13 8"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              Drag to tilt
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 18,
                right: 18,
                padding: "8px 14px",
                borderRadius: 999,
                background: "rgba(20,14,8,0.55)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(246,241,232,0.12)",
                fontSize: 11,
                letterSpacing: ".12em",
                color: "var(--sun-soft)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {Math.round((rot * 180) / Math.PI)}°
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="eyebrow" style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ width: 24, height: 1, background: "rgba(246,241,232,.55)" }} />
              Now examining
            </div>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 38,
                lineHeight: 1,
                color: "var(--ivory)",
              }}
            >
              {piece.name}
            </h3>
            <p style={{ fontSize: 14.5, color: "rgba(246,241,232,0.7)", lineHeight: 1.55 }}>
              {piece.finish}
            </p>

            <div className="hairline" style={{ margin: "6px 0" }} />

            <DetailRow k="Materials" v={piece.materials} />
            <DetailRow k="Dimensions" v={piece.dims} />
            <DetailRow k="Lead time" v="8 — 14 weeks" />
            <DetailRow k="Made in" v="Jodhpur, Rajasthan" />

            <div className="hairline" />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div
                style={{
                  fontSize: 10.5,
                  letterSpacing: ".24em",
                  textTransform: "uppercase",
                  color: "rgba(246,241,232,.55)",
                }}
              >
                From
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 30,
                  color: "var(--sun-soft)",
                }}
              >
                {piece.price}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }}>
                Enquire <span className="arrow">→</span>
              </button>
              <button className="btn btn-ghost" style={{ padding: "12px 14px" }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 6 V13 H13 V6 M5 6 V4 a3 3 0 0 1 6 0 V6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
