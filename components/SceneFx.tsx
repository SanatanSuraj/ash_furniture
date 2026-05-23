"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Dust particles drifting in sunlight (canvas, GPU-light)
export function DustField({
  density = 60,
  color = "rgba(243,214,153,0.55)",
}: {
  density?: number;
  color?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cnv = ref.current;
    if (!cnv) return;
    const ctx = cnv.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      raf = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; wob: number };
    let particles: P[] = [];
    const resize = () => {
      const r = cnv.getBoundingClientRect();
      w = cnv.width = r.width * devicePixelRatio;
      h = cnv.height = r.height * devicePixelRatio;
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
        vy: -Math.random() * 0.12 * devicePixelRatio - 0.04,
        r: (Math.random() * 1.6 + 0.4) * devicePixelRatio,
        a: Math.random() * 0.6 + 0.25,
        wob: Math.random() * Math.PI * 2,
      }));
    };
    const tick = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.0006 + p.wob) * 0.15;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.fillStyle = color.replace(/[\d.]+\)$/, p.a.toFixed(2) + ")");
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density, color]);
  return <canvas ref={ref} className="scene-canvas" style={{ mixBlendMode: "screen" }} />;
}

// Soft animated SVG curtain
export function Curtain({
  side = "left",
  color = "#e8d9b8",
  opacity = 0.92,
}: {
  side?: "left" | "right";
  color?: string;
  opacity?: number;
}) {
  const mirror = side === "right" ? "scaleX(-1)" : "none";
  return (
    <svg
      viewBox="0 0 240 900"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        [side]: 0,
        width: "min(22vw, 320px)",
        height: "100%",
        transform: mirror,
        opacity,
        pointerEvents: "none",
        filter: "drop-shadow(0 30px 60px rgba(0,0,0,.45))",
      }}
    >
      <defs>
        <linearGradient id={`cu-${side}`} x1="0" x2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.95" />
          <stop offset="0.4" stopColor={color} stopOpacity="0.7" />
          <stop offset="1" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {Array.from({ length: 7 }).map((_, i) => {
        const x = i * 36;
        return (
          <path
            key={i}
            d={`M${x},0 Q${x + 12},450 ${x + 6},900 L${x + 30},900 Q${x + 24},450 ${x + 36},0 Z`}
            fill={`url(#cu-${side})`}
            style={{
              transformOrigin: "center top",
              animation: `cu-sway ${5 + i * 0.4}s ease-in-out ${i * 0.2}s infinite alternate`,
            }}
          />
        );
      })}
    </svg>
  );
}

// Mouse parallax wrapper — translates [data-depth] children
export function ParallaxScene({
  children,
  strength = 14,
}: {
  children: ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rx = 0,
      ry = 0,
      tx = 0,
      ty = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      tx = cx * strength;
      ty = cy * strength;
    };
    const tick = () => {
      rx += (tx - rx) * 0.06;
      ry += (ty - ry) * 0.06;
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((node) => {
        const d = parseFloat(node.dataset.depth || "0");
        node.style.transform = `translate3d(${-rx * d}px,${-ry * d}px,0)`;
      });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [strength]);
  return (
    <div ref={ref} className="scene-canvas" style={{ pointerEvents: "auto" }}>
      {children}
    </div>
  );
}
