"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { Volume2, VolumeX, Menu, X } from "./Icons";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [overLightSurface, setOverLightSurface] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundActive, setSoundActive] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const fiberSection = document.getElementById(siteConfig.fiberAndLoom.sectionId);
      if (fiberSection) {
        const rect = fiberSection.getBoundingClientRect();
        setOverLightSurface(rect.top <= 72);
      } else {
        setOverLightSurface(window.scrollY > window.innerHeight * 2.5);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Subtle ambient harmonic synthesizer using Web Audio API
  const toggleAmbientSound = () => {
    if (!soundActive) {
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = audioCtx || new AudioContextClass();
        if (ctx.state === "suspended") {
          ctx.resume();
        }

        if (!audioCtx) {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gainNode = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(280, ctx.currentTime);

          osc1.type = "sine";
          osc1.frequency.setValueAtTime(108, ctx.currentTime);
          osc2.type = "triangle";
          osc2.frequency.setValueAtTime(162, ctx.currentTime);

          gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 3);

          osc1.connect(filter);
          osc2.connect(filter);
          filter.connect(gainNode);
          gainNode.connect(ctx.destination);

          osc1.start();
          osc2.start();

          setAudioCtx(ctx);
        }

        setSoundActive(true);
      } catch (e) {
        console.warn("Web Audio not allowed or failed:", e);
      }
    } else {
      if (audioCtx) {
        audioCtx.suspend();
      }
      setSoundActive(false);
    }
  };

  const homeHref = siteConfig.navigation.homeHref;

  const headerSurfaceClass = overLightSurface
    ? "bg-bg-primary/92 backdrop-blur-md border-b border-loom-border text-ink-primary shadow-sm"
    : scrolled
      ? "bg-bg-dark/80 backdrop-blur-md border-b border-bg-primary/10 text-bg-primary"
      : "bg-gradient-to-b from-bg-dark/70 to-transparent text-bg-primary";

  const navLinkColor = overLightSurface
    ? "text-ink-secondary hover:text-ink-primary"
    : "text-bg-primary/80 hover:text-bg-primary";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-loom ${headerSurfaceClass}`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between transition-all duration-500 ease-loom ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Brand */}
        <a href={homeHref} className="flex items-center gap-3 group">
          <div
            className={`w-9 h-9 rounded-sm border flex items-center justify-center transition-colors ${
              overLightSurface
                ? "border-loom-border bg-bg-secondary group-hover:border-primary"
                : "border-bg-primary/25 bg-bg-dark/50 group-hover:border-primary"
            }`}
          >
            <span className="font-display text-lg font-semibold">
              {siteConfig.brand.monogram}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg tracking-[0.14em] uppercase font-semibold leading-none">
              {siteConfig.brand.name}
            </span>
            <span
              className={`text-[10px] font-mono tracking-[0.08em] uppercase mt-1 ${
                overLightSurface ? "text-ink-secondary" : "text-bg-primary/65"
              }`}
            >
              {siteConfig.brand.subtitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-[0.12em]">
          {siteConfig.navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`${navLinkColor} transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full after:transition-all after:duration-300`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-3">
          {siteConfig.features.enableAmbientAudio && (
            <button
              onClick={toggleAmbientSound}
              aria-label="Activar o silenciar sonido ambiental"
              className={`p-2 rounded-sm border transition-all flex items-center justify-center ${
                overLightSurface
                  ? "border-loom-border bg-bg-secondary/70 hover:border-primary text-ink-secondary"
                  : "border-bg-primary/20 bg-bg-dark/40 hover:border-primary text-bg-primary/80"
              }`}
              title={soundActive ? "Silenciar paisaje sonoro andino" : "Reproducir paisaje sonoro andino"}
            >
              {soundActive ? (
                <Volume2 className="w-4 h-4 text-primary animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          )}

          <a
            href={siteConfig.navigation.cta.href}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary hover:bg-primary-hover text-bg-primary text-xs font-mono uppercase tracking-[0.12em] font-medium transition-colors duration-300"
          >
            <span>{siteConfig.navigation.cta.label}</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 focus:outline-none"
            aria-label="Abrir o cerrar menú de navegación"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bg-primary border-b border-loom-border px-6 py-8 flex flex-col gap-5 text-sm font-mono uppercase tracking-[0.1em] text-ink-primary">
          {siteConfig.navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`hover:text-primary transition-colors ${
                item.accent ? "text-primary font-semibold" : ""
              }`}
            >
              {item.mobileLabel}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
