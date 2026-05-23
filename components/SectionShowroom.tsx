"use client";

import { useState, type ReactNode } from "react";
import { PhotoBackdrop, PHOTOS } from "./PhotoBackdrop";
import { DustField } from "./SceneFx";

function ShowroomFact({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div>
      <div className="eyebrow" style={{ marginBottom: 8 }}>
        {k}
      </div>
      <div style={{ fontSize: 15, color: "var(--ivory)", lineHeight: 1.45 }}>{v}</div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="eyebrow dark">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: "transparent",
          border: 0,
          borderBottom: "1px solid rgba(61,41,24,.25)",
          padding: "10px 0 8px",
          color: "var(--walnut)",
          fontSize: 15,
          fontFamily: "inherit",
          outline: "none",
          transition: "border-color .3s var(--ease-out)",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--walnut)")}
        onBlur={(e) => (e.target.style.borderColor = "rgba(61,41,24,.25)")}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="eyebrow dark">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: "transparent",
          border: 0,
          borderBottom: "1px solid rgba(61,41,24,.25)",
          padding: "10px 0 8px",
          color: "var(--walnut)",
          fontSize: 15,
          fontFamily: "inherit",
          outline: "none",
          appearance: "none",
        }}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export function SectionShowroom() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    pieces: "Living room",
  });
  const [sent, setSent] = useState(false);
  return (
    <section
      id="showroom"
      data-screen-label="07 Showroom — contact"
      style={{
        position: "relative",
        padding: "140px 0 80px",
        overflow: "hidden",
        background: "#13100a",
      }}
    >
      {/* Real interior photo backdrop */}
      <PhotoBackdrop src={PHOTOS.showroom} alt="Showroom interior" focal="50% 50%" zIndex={1} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, rgba(8,5,2,.7) 0%, rgba(8,5,2,.5) 35%, rgba(8,5,2,.2) 60%, rgba(8,5,2,.3) 100%)," +
            "linear-gradient(180deg, rgba(8,5,2,.4) 0%, rgba(8,5,2,.1) 40%, rgba(8,5,2,.5) 100%)",
        }}
      />
      {/* SVG fallback / accent (kept as code, hidden) */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, zIndex: 0 }}
      >
        <defs>
          <linearGradient id="sh-wall" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2a1c0e" />
            <stop offset=".55" stopColor="#3d2918" />
            <stop offset="1" stopColor="#13100a" />
          </linearGradient>
          <linearGradient id="sh-floor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#a89478" />
            <stop offset="1" stopColor="#3d2918" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1600" height="540" fill="url(#sh-wall)" />
        {[260, 760, 1260].map((x) => (
          <g key={x}>
            <path
              d={`M${x - 130} 540 L${x - 130} 200 Q${x} 60 ${x + 130} 200 L${x + 130} 540 Z`}
              fill="#f3d699"
              opacity=".55"
            />
            <path
              d={`M${x - 130} 540 L${x - 130} 200 Q${x} 60 ${x + 130} 200 L${x + 130} 540 Z`}
              fill="none"
              stroke="#0a0604"
              strokeWidth="3"
            />
          </g>
        ))}
        <polygon points="0,540 1600,540 1600,900 0,900" fill="url(#sh-floor)" />
        <polygon
          points="0,540 1600,540 1600,900 0,900"
          fill="rgba(255,236,200,.12)"
          style={{ mixBlendMode: "screen" }}
        />
        <g opacity=".6">
          <rect x="80" y="500" width="200" height="40" rx="6" fill="#1a0f08" />
          <rect x="320" y="490" width="160" height="50" rx="6" fill="#1a0f08" />
          <rect x="1080" y="490" width="220" height="50" rx="6" fill="#1a0f08" />
          <rect x="1380" y="510" width="160" height="30" rx="4" fill="#1a0f08" />
        </g>
      </svg>
      <DustField density={40} color="rgba(243,214,153,0.5)" />
      <div className="vignette" style={{ zIndex: 3 }} />

      <div
        style={{
          position: "relative",
          zIndex: 5,
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 clamp(24px,5vw,72px)",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <div>
          <div
            className="eyebrow"
            style={{ marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}
          >
            <span style={{ width: 24, height: 1, background: "rgba(246,241,232,.55)" }} />
            06 — Visit
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(48px, 7vw, 104px)",
              color: "var(--ivory)",
              marginBottom: 26,
            }}
          >
            Come spend an{" "}
            <span className="ital" style={{ color: "var(--sun-soft)" }}>
              afternoon
            </span>
            <br />
            with the collection.
          </h2>
          <p className="support" style={{ fontSize: 17, marginBottom: 36 }}>
            The Mumbai showroom is by appointment. We pour you a coffee, you sit on everything,
            and we talk about your home for as long as it takes.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              marginBottom: 28,
            }}
          >
            <ShowroomFact
              k="Address"
              v={
                <>
                  14 Worli Sea Face
                  <br />
                  Mumbai 400018
                </>
              }
            />
            <ShowroomFact
              k="Hours"
              v={
                <>
                  Tue — Sun
                  <br />
                  11:00 — 19:00
                </>
              }
            />
            <ShowroomFact
              k="Direct"
              v={
                <>
                  +91 22 6171 0040
                  <br />
                  visit@ashish.studio
                </>
              }
            />
            <ShowroomFact
              k="Workshop"
              v={
                <>
                  Jodhpur, Rajasthan
                  <br />
                  Tours by request
                </>
              }
            />
          </div>
        </div>

        <div className="glass-light" style={{ padding: 36, color: "var(--matte)" }}>
          <div className="eyebrow dark" style={{ marginBottom: 10 }}>
            Book a visit
          </div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 36,
              color: "var(--walnut)",
              marginBottom: 24,
              lineHeight: 1.05,
            }}
          >
            Reserve your afternoon.
          </h3>
          {sent ? (
            <div style={{ padding: "30px 0", color: "var(--walnut)" }}>
              <div style={{ fontSize: 38, marginBottom: 8 }}>✓</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 24 }}>
                Booked. We&apos;ll be in touch.
              </div>
              <div style={{ fontSize: 13.5, color: "rgba(61,41,24,.65)", marginTop: 8 }}>
                Check {form.email || "your inbox"} for a confirmation within the hour.
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              <Field
                label="Your name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                placeholder="Priya Mehta"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="priya@email.com"
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <Field
                  label="Preferred date"
                  type="date"
                  value={form.date}
                  onChange={(v) => setForm({ ...form, date: v })}
                />
                <SelectField
                  label="Interested in"
                  value={form.pieces}
                  onChange={(v) => setForm({ ...form, pieces: v })}
                  options={["Living room", "Dining", "Bedroom", "Whole home", "Just browsing"]}
                />
              </div>
              <button
                type="submit"
                className="btn btn-dark"
                style={{
                  marginTop: 8,
                  padding: "16px 22px",
                  justifyContent: "center",
                  fontSize: 14,
                }}
              >
                Book my visit <span className="arrow">→</span>
              </button>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(61,41,24,.55)",
                  textAlign: "center",
                  marginTop: 4,
                }}
              >
                No deposit · We&apos;ll confirm by phone · Reschedule any time
              </div>
            </form>
          )}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 5,
          maxWidth: 1280,
          margin: "120px auto 0",
          padding: "30px clamp(24px,5vw,72px)",
          borderTop: "1px solid rgba(246,241,232,.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 20,
          color: "rgba(246,241,232,.5)",
          fontSize: 12,
          letterSpacing: ".02em",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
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
              fontSize: 14,
              color: "rgba(246,241,232,.7)",
            }}
          >
            Ashish Furniture · est. 1987
          </span>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <a href="#">Catalogue</a>
          <a href="#">Trade program</a>
          <a href="#">Care guide</a>
          <a href="#">Press</a>
          <a href="#">Instagram</a>
        </div>
        <div>© 2026 · Crafted in India</div>
      </div>
    </section>
  );
}
