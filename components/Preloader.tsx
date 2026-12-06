"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";

interface PreloaderProps {
  progress: number;
  isLoaded: boolean;
  totalFrames: number;
  loadedFrames: number;
}

export const Preloader: React.FC<PreloaderProps> = ({
  progress,
  isLoaded,
  totalFrames,
  loadedFrames,
}) => {
  const { preloader, brand } = siteConfig;

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-bg-dark px-6 py-10 md:px-16 md:py-14 text-bg-primary select-none"
        >
          {/* Top Zigzag Chevron Pattern */}
          <div className="pattern-zigzag absolute top-0 left-0 right-0" />

          {/* Top Brand Marker */}
          <div className="w-full flex justify-between items-center text-[11px] tracking-[0.12em] uppercase text-bg-primary/60 font-mono">
            <span className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse" />
              {preloader.topLeft}
            </span>
            <span className="hidden sm:inline">{preloader.topCenter}</span>
            <span className="text-secondary">{preloader.topRight}</span>
          </div>

          {/* Centerpiece: Editorial Title & Progress */}
          <div className="flex flex-col items-center text-center max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs uppercase tracking-[0.22em] text-secondary font-mono mb-4"
            >
              {preloader.eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl font-bold uppercase tracking-wider text-bg-primary mb-6"
            >
              {brand.spacedName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
              className="font-display text-lg sm:text-xl text-bg-primary/75 italic max-w-lg mb-12 leading-relaxed"
            >
              &ldquo;{preloader.quote}&rdquo;
            </motion.p>

            {/* Linear Progress Bar */}
            <div className="w-full max-w-md flex flex-col items-center gap-3">
              <div className="w-full h-[3px] bg-bg-primary/15 rounded-pill overflow-hidden relative">
                <motion.div
                  className="h-full bg-primary"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.2 }}
                />
              </div>

              <div className="w-full flex justify-between items-center text-[11px] font-mono text-bg-primary/60">
                <span className="tracking-[0.1em]">
                  {preloader.progressLabel} [{loadedFrames}/{totalFrames}]
                </span>
                <span className="text-bg-primary font-semibold tracking-wider">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Footnote */}
          <div className="w-full flex justify-between items-center text-[10px] tracking-[0.12em] uppercase text-bg-primary/45 font-mono">
            <span>{preloader.footerLeft}</span>
            <span>{preloader.footerRight}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
