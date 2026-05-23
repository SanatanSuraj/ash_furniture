"use client";

import type { ReactNode } from "react";
import { useReveal } from "./hooks";

export function FloatingChip({
  top,
  left,
  right,
  delay = 0,
  title,
  sub,
  price,
  swatch,
}: {
  top?: string;
  left?: string;
  right?: string;
  delay?: number;
  title: string;
  sub: string;
  price: string;
  swatch: string;
}) {
  const [ref, v] = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        top,
        left,
        right,
        zIndex: 20,
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0)" : "translateY(20px)",
        transition: `all 1.1s ${delay}s var(--ease-cine)`,
      }}
    >
      <div
        className="glass"
        style={{
          padding: "12px 16px 12px 12px",
          display: "flex",
          gap: 14,
          alignItems: "center",
          minWidth: 250,
          animation: `chip-float 7s ease-in-out ${delay * 2}s infinite alternate`,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: swatch,
            boxShadow:
              "inset 0 0 0 1px rgba(255,255,255,.25), 0 8px 22px -10px rgba(0,0,0,.5)",
          }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "var(--ivory)" }}>
            {title}
          </div>
          <div style={{ fontSize: 11.5, color: "rgba(246,241,232,.62)", marginTop: 1 }}>{sub}</div>
          <div
            style={{
              fontSize: 12,
              color: "var(--sun-soft)",
              marginTop: 4,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {price}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SectionCopy({
  eyebrow,
  head,
  body,
  dark = false,
  align = "start",
  scrim = false,
}: {
  eyebrow: string;
  head: ReactNode;
  body: string;
  dark?: boolean;
  align?: "start" | "end";
  scrim?: boolean;
}) {
  const [ref, v] = useReveal<HTMLDivElement>();
  const content = (
    <>
      <div
        className={`eyebrow${dark ? " dark" : ""}`}
        style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 18 }}
      >
        <span
          style={{
            width: 24,
            height: 1,
            background: dark ? "rgba(61,41,24,.55)" : "rgba(246,241,232,.55)",
          }}
        />
        {eyebrow}
      </div>
      <h2 className="display" style={{ fontSize: "clamp(38px, 5.4vw, 76px)", marginBottom: 20 }}>
        {head}
      </h2>
      <p className={`support${dark ? " dark" : ""}`} style={{ fontSize: 15.5 }}>
        {body}
      </p>
    </>
  );
  return (
    <div
      ref={ref}
      style={{
        maxWidth: 560,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        color: dark ? "var(--walnut)" : "var(--ivory)",
        alignSelf: align === "end" ? "flex-end" : "flex-start",
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0)" : "translateY(24px)",
        transition: "all 1.2s var(--ease-cine)",
      }}
    >
      {scrim ? (
        <div className={`copy-scrim${dark ? " light" : ""}`}>{content}</div>
      ) : (
        content
      )}
    </div>
  );
}
