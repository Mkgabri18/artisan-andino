"use client";

import React from "react";
import { siteConfig } from "@/config/site";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-16 bg-bg-primary text-ink-primary"
    >
      <div className="max-w-3xl text-center">
        <span className="text-caption-craft text-primary block mb-4">
          {siteConfig.brand.subtitle}
        </span>
        <h1 className="text-fluid-hero mb-6">{siteConfig.brand.name}</h1>
        <p className="text-base text-ink-secondary">{siteConfig.brand.tagline}</p>
      </div>
    </section>
  );
};
