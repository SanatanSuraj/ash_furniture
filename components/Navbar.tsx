"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        display: "flex",
        justifyContent: "center",
        padding: "20px 24px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          display: "flex",
          alignItems: "center",
          gap: 36,
          padding: scrolled ? "10px 16px 10px 22px" : "14px 16px 14px 26px",
          borderRadius: 999,
          background: scrolled ? "rgba(12,9,5,0.55)" : "rgba(20,14,8,0.18)",
          backdropFilter: "blur(28px) saturate(140%)",
          WebkitBackdropFilter: "blur(28px) saturate(140%)",
          border: `1px solid ${scrolled ? "rgba(246,241,232,0.18)" : "rgba(246,241,232,0.08)"}`,
          boxShadow: scrolled ? "0 18px 60px -22px rgba(0,0,0,0.7)" : "none",
          transition: "all .6s var(--ease-cine)",
          minWidth: "min(720px, 92vw)",
          animation: "nav-in 1.2s 1.2s var(--ease-cine) both",
        }}
      >
        <a href="#hero" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="1" y="1" width="20" height="20" rx="5" stroke="rgba(246,241,232,0.7)" />
            <path
              d="M6.5 15 L11 7 L15.5 15 M8.2 12.4 H13.8"
              stroke="var(--ivory)"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              letterSpacing: ".02em",
              color: "var(--ivory)",
            }}
          >
            Ashish
            <span style={{ fontStyle: "italic", opacity: 0.55, marginLeft: 4 }}>Furniture</span>
          </span>
        </a>
        <div style={{ flex: 1 }} />
        <div
          style={{
            display: "flex",
            gap: 26,
            fontSize: 12.5,
            color: "rgba(246,241,232,0.72)",
            letterSpacing: ".02em",
          }}
        >
          {["Living", "Dining", "Bedroom", "Showcase", "Showroom"].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              style={{ transition: "color .3s var(--ease-out)", padding: "4px 0" }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--ivory)")}
              onMouseOut={(e) =>
                (e.currentTarget.style.color = "rgba(246,241,232,0.72)")
              }
            >
              {s}
            </a>
          ))}
        </div>
        <button
          className="btn"
          style={{
            padding: "9px 16px",
            fontSize: 12.5,
            background: "var(--ivory)",
            color: "var(--matte)",
            borderRadius: 999,
          }}
        >
          Book a visit <span className="arrow">→</span>
        </button>
      </div>
    </nav>
  );
}
