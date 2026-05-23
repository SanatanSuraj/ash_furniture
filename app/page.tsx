"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Navbar } from "@/components/Navbar";
import { SectionBedroom } from "@/components/SectionBedroom";
import { SectionDining } from "@/components/SectionDining";
import { SectionGallery } from "@/components/SectionGallery";
import { SectionLiving } from "@/components/SectionLiving";
import { SectionShowcase } from "@/components/SectionShowcase";
import { SectionShowroom } from "@/components/SectionShowroom";

export default function Page() {
  const [introOver, setIntroOver] = useState(false);

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(60% 50% at 75% 30%, rgba(243,214,153,0.1), transparent 70%)",
          mixBlendMode: "screen",
        }}
      />

      {!introOver && <Intro onDone={() => setIntroOver(true)} />}

      <Navbar />

      <main>
        <Hero />
        <SectionLiving />
        <SectionDining />
        <SectionBedroom />
        <SectionShowcase />
        <SectionGallery />
        <SectionShowroom />
      </main>

      <div className="grain" />
    </>
  );
}
