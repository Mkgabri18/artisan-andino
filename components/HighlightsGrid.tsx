"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export const HighlightsGrid: React.FC = () => {
  const { fiberAndLoom } = siteConfig;

  return (
    <section
      id={fiberAndLoom.sectionId}
      className="relative w-full py-24 md:py-32 px-6 md:px-16 bg-bg-primary text-ink-primary overflow-hidden"
    >
      {/* Top Tokapu Stepped-Diamond Divider */}
      <div className="tokapu-divider absolute top-0 left-0 right-0" />
      {/* Subtle Raw Wool Paper Texture */}
      <div className="wool-grain-overlay absolute inset-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Asymmetric 2-Column Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <span className="text-caption-craft text-tertiary font-semibold block mb-3">
              {fiberAndLoom.eyebrow}
            </span>
            <h2 className="text-fluid-h2 text-ink-primary">
              {fiberAndLoom.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-ink-secondary leading-relaxed">
              {fiberAndLoom.description}
            </p>
          </div>
        </div>

        {/* Asymmetric 2-Column Fiber Comparison: Baby Alpaca (7 cols) vs Highland Llama (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 mb-20">
          {fiberAndLoom.fibers.map((fiber, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.article
                key={fiber.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`woven-card p-8 md:p-10 flex flex-col justify-between relative overflow-hidden ${
                  isPrimary ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ backgroundColor: fiber.accentColor }}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-ink-secondary">
                      {fiber.eyebrow}
                    </span>
                    <span className="px-3 py-1 rounded-pill bg-bg-primary border border-loom-border text-[11px] font-mono font-medium text-tertiary">
                      {fiber.altitude}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                    <h3 className="text-fluid-h3 text-ink-primary">
                      {fiber.title}
                    </h3>
                    <span
                      className="font-mono text-sm font-semibold tracking-wider"
                      style={{ color: fiber.accentColor }}
                    >
                      {fiber.micron}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-8">
                    {fiber.summary}
                  </p>
                </div>

                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-loom-border mb-5">
                    {fiber.attributes.map((attr) => (
                      <div key={attr.label}>
                        <span className="block text-[10px] font-mono tracking-[0.08em] uppercase text-ink-secondary mb-1">
                          {attr.label}
                        </span>
                        <span className="block text-xs font-mono font-semibold text-ink-primary">
                          {attr.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-ink-secondary">
                    <span className="font-mono uppercase tracking-[0.08em] text-primary font-semibold mr-2">
                      IDEAL FOR:
                    </span>
                    <span>{fiber.idealFor}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Natural Pigment Swatches Section */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-caption-craft text-secondary font-semibold block mb-2">
                NATURAL DYE HERITAGE
              </span>
              <h3 className="text-fluid-h3 text-ink-primary">
                {fiberAndLoom.dyesTitle}
              </h3>
            </div>
            <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
              {fiberAndLoom.dyesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {fiberAndLoom.swatches.map((swatch, idx) => (
              <motion.div
                key={swatch.hex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="woven-card p-5 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="w-full h-24 rounded-sm mb-4 border border-ink-primary/10 relative overflow-hidden"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <div className="wool-grain-overlay absolute inset-0 opacity-20" />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-bg-primary/90 text-ink-primary font-mono text-[10px] font-medium">
                      {swatch.hex}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-ink-secondary block mb-1">
                    {swatch.quechuaName}
                  </span>
                  <h4 className="font-display text-xl font-semibold text-ink-primary mb-2">
                    {swatch.name}
                  </h4>
                  <p className="text-xs text-ink-secondary leading-relaxed mb-3">
                    {swatch.source}
                  </p>
                </div>
                <p className="text-[11px] font-mono text-ink-secondary/85 pt-3 border-t border-loom-border">
                  {swatch.notes}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Weaver's Manifesto Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="woven-card p-8 md:p-14 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 bottom-0 w-1 bg-primary" />
          <div className="max-w-3xl">
            <span className="text-caption-craft text-primary font-semibold mb-4 block">
              {fiberAndLoom.quoteBanner.eyebrow}
            </span>
            <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-medium text-ink-primary leading-snug mb-5">
              &ldquo;{fiberAndLoom.quoteBanner.quote}&rdquo;
            </blockquote>
            <p className="text-xs font-mono text-ink-secondary tracking-[0.1em] uppercase">
              {fiberAndLoom.quoteBanner.attribution}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
