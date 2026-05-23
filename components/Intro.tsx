"use client";

import { useEffect, useState } from "react";

export function Intro({ onDone }: { onDone?: () => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setOpen(true), 350);
    const t2 = setTimeout(() => onDone?.(), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        pointerEvents: "none",
        display: "flex",
      }}
    >
      <div
        style={{
          flex: 1,
          background: "#050402",
          transform: open ? "translateX(-100%)" : "translateX(0)",
          transition: "transform 1.6s cubic-bezier(.7,0,.15,1)",
        }}
      />
      <div
        style={{
          flex: 1,
          background: "#050402",
          transform: open ? "translateX(100%)" : "translateX(0)",
          transition: "transform 1.6s cubic-bezier(.7,0,.15,1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: open ? 0 : 1,
          transition: "opacity .4s ease",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <svg width="56" height="56" viewBox="0 0 22 22" fill="none">
          <rect x="1" y="1" width="20" height="20" rx="5" stroke="rgba(246,241,232,0.7)" />
          <path
            d="M6.5 15 L11 7 L15.5 15 M8.2 12.4 H13.8"
            stroke="var(--ivory)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 26,
            color: "var(--ivory)",
            letterSpacing: ".04em",
          }}
        >
          Ashish <span style={{ fontStyle: "italic", opacity: 0.6 }}>Furniture</span>
        </div>
        <div className="eyebrow" style={{ color: "rgba(246,241,232,.55)" }}>
          Entering the villa
        </div>
      </div>
    </div>
  );
}
