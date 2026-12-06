"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Check, ArrowUpRight } from "./Icons";

export const ShowcaseSection: React.FC = () => {
  const { garments } = siteConfig;
  const [reservedTitles, setReservedTitles] = useState<string[]>([]);

  const toggleReserve = (title: string) => {
    setReservedTitles((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  return (
    <section
      id={garments.sectionId}
      className="relative w-full py-24 md:py-32 px-6 md:px-16 bg-bg-primary text-ink-primary overflow-hidden"
    >
      {/* Top Stepped-Diamond Tokapu Pattern */}
      <div className="pattern-tokapu-diamond absolute top-0 left-0 right-0" />
      <div className="wool-grain-overlay absolute inset-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Lookbook Header & Craft Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-7">
            <span className="text-caption-craft text-primary font-semibold mb-3 block">
              {garments.eyebrow}
            </span>
            <h2 className="text-fluid-h2 text-ink-primary mb-5">
              {garments.title}
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed max-w-2xl">
              {garments.description}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-loom-border lg:pl-8">
            {garments.stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-primary block mb-1">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono tracking-[0.08em] uppercase text-ink-secondary leading-tight block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Curated Garments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {garments.cards.map((card, idx) => {
            const isReserved = reservedTitles.includes(card.title);
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="woven-card p-8 md:p-10 flex flex-col justify-between"
              >
                <div>
                  {/* Origin & Loom Hours Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="px-3 py-1 rounded-pill bg-tertiary/10 text-tertiary border border-tertiary/20 text-[10px] font-mono font-semibold uppercase tracking-[0.08em]">
                      {card.origin}
                    </span>
                    <span className="text-[11px] font-mono text-ink-secondary font-medium">
                      {card.loomHours}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="text-fluid-h3 text-ink-primary">
                      {card.title}
                    </h3>
                    <span className="font-mono text-sm font-semibold text-ink-primary shrink-0">
                      {card.price}
                    </span>
                  </div>

                  {/* Micron & Fiber */}
                  <p className="text-[11px] font-mono text-kantuta font-medium uppercase tracking-[0.06em] mb-4">
                    {card.micron} • {card.fiber}
                  </p>

                  {/* Editorial Description */}
                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-8">
                    {card.description}
                  </p>
                </div>

                {/* Card Footer: Dye Swatches + Primary CTA */}
                <div className="pt-5 border-t border-loom-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-ink-secondary mr-1">
                      TINTES:
                    </span>
                    {card.swatchHexes.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 rounded-full border border-ink-primary/20"
                        style={{ backgroundColor: hex }}
                        title={`Pigmento natural ${hex}`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleReserve(card.title)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs font-mono uppercase tracking-[0.1em] font-medium transition-colors duration-300 ${
                      isReserved
                        ? "bg-tertiary-accent text-bg-primary"
                        : "bg-primary hover:bg-primary-hover text-bg-primary"
                    }`}
                  >
                    {isReserved ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Añadido a la consulta</span>
                      </>
                    ) : (
                      <>
                        <span>{card.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
