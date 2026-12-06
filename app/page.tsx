import React from "react";
import { Navbar } from "@/components/Navbar";
import { ScrollCanvas } from "@/components/ScrollCanvas";
import { HighlightsGrid } from "@/components/HighlightsGrid";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg-primary text-ink-primary">
      <Navbar />
      <ScrollCanvas />
      <HighlightsGrid />
      <ShowcaseSection />
      <Footer />
    </main>
  );
}
