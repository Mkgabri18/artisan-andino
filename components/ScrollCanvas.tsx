"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Preloader } from "./Preloader";
import { ChevronDown, ICON_MAP } from "./Icons";

export const ScrollCanvas: React.FC = () => {
  const { scrollCanvas, features, theme } = siteConfig;
  const totalFrames = scrollCanvas.totalFrames;
  const readyThreshold = Math.min(scrollCanvas.readyThreshold, totalFrames);
  const debugMode = features.enableDebugHud;
  const chapters = scrollCanvas.chapters;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(totalFrames).fill(null)
  );

  const targetFrameIndex = useRef<number>(0);
  const lerpedFrame = useRef<number>(0);
  const lastDrawnIndex = useRef<number>(-1);
  const needsRedraw = useRef<boolean>(true);
  const animationFrameId = useRef<number | null>(null);
  const isMobileRef = useRef<boolean>(false);

  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [currentProgress, setCurrentProgress] = useState<number>(0);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState<number>(1);
  const [activeChapter, setActiveChapter] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const getFrameUrl = useCallback(
    (index: number) => {
      const frameNum = String(index + 1).padStart(scrollCanvas.framePadLength, "0");
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      return `${basePath}${scrollCanvas.frameDirectory}/${scrollCanvas.framePrefix}${frameNum}.${scrollCanvas.frameExtension}`;
    },
    [
      scrollCanvas.frameDirectory,
      scrollCanvas.frameExtension,
      scrollCanvas.framePadLength,
      scrollCanvas.framePrefix,
    ]
  );

  const drawFrame = useCallback(
    (frameIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const cWidth = canvas.width;
      const cHeight = canvas.height;

      ctx.fillStyle = theme.canvasBackground;
      ctx.fillRect(0, 0, cWidth, cHeight);

      let imgToDraw = imagesRef.current[frameIdx];
      if (!imgToDraw) {
        for (let offset = 1; offset < totalFrames; offset++) {
          if (frameIdx - offset >= 0 && imagesRef.current[frameIdx - offset]) {
            imgToDraw = imagesRef.current[frameIdx - offset];
            break;
          }
          if (frameIdx + offset < totalFrames && imagesRef.current[frameIdx + offset]) {
            imgToDraw = imagesRef.current[frameIdx + offset];
            break;
          }
        }
      }

      if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
        return;
      }

      const imgWidth = imgToDraw.naturalWidth;
      const imgHeight = imgToDraw.naturalHeight;

      const scale = Math.max(cWidth / imgWidth, cHeight / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      const offsetX = (cWidth - drawWidth) / 2;
      const offsetY = (cHeight - drawHeight) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      try {
        ctx.drawImage(imgToDraw, offsetX, offsetY, drawWidth, drawHeight);
        lastDrawnIndex.current = frameIdx;
      } catch (e) {
        console.warn("drawImage trap:", e);
      }
    },
    [theme.canvasBackground, totalFrames]
  );

  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    isMobileRef.current = window.innerWidth < 768 || window.innerHeight > window.innerWidth;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();

    const newWidth = Math.floor(rect.width * dpr);
    const newHeight = Math.floor(rect.height * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
      needsRedraw.current = true;
      drawFrame(targetFrameIndex.current);
    }
  }, [drawFrame]);

  useEffect(() => {
    let isCancelled = false;
    let completed = 0;
    let readyTriggered = false;

    const loadFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = getFrameUrl(index);

        const onDone = () => {
          if (!isCancelled) {
            imagesRef.current[index] = img;
            completed++;
            setLoadedCount(completed);

            if (completed === 1) {
              handleResize();
              drawFrame(0);
            }

            if (Math.round(lerpedFrame.current) === index) {
              needsRedraw.current = true;
            }

            if (completed >= readyThreshold && !readyTriggered) {
              readyTriggered = true;
              setIsReady(true);
            }
          }
          resolve();
        };

        const onError = () => {
          resolve();
        };

        if (typeof img.decode === "function") {
          img
            .decode()
            .then(onDone)
            .catch(() => {
              img.onload = onDone;
              img.onerror = onError;
            });
        } else {
          (img as HTMLImageElement).onload = onDone;
          (img as HTMLImageElement).onerror = onError;
        }
      });
    };

    const loadAllFrames = async () => {
      const priorityQueue: number[] = [];
      const initialBatch = Math.min(30, totalFrames);

      for (let i = 0; i < initialBatch; i++) priorityQueue.push(i);
      for (let i = initialBatch; i < totalFrames; i += 10) priorityQueue.push(i);
      for (let i = 0; i < totalFrames; i++) {
        if (!priorityQueue.includes(i)) priorityQueue.push(i);
      }

      let cursor = 0;
      const worker = async () => {
        while (cursor < priorityQueue.length && !isCancelled) {
          const idx = priorityQueue[cursor++];
          if (idx !== undefined && !imagesRef.current[idx]) {
            await loadFrame(idx);
          }
        }
      };

      const workers = Array.from(
        { length: scrollCanvas.concurrentDownloadLimit },
        () => worker()
      );
      await Promise.all(workers);

      if (!isCancelled) {
        setIsReady(true);
      }
    };

    loadAllFrames();

    return () => {
      isCancelled = true;
    };
  }, [drawFrame, getFrameUrl, handleResize, readyThreshold, scrollCanvas.concurrentDownloadLimit, totalFrames]);

  useEffect(() => {
    const loop = () => {
      const target = targetFrameIndex.current;
      const diff = target - lerpedFrame.current;

      const lerpFactor = isMobileRef.current ? 0.28 : 0.22;
      if (Math.abs(diff) > 0.05) {
        lerpedFrame.current += diff * lerpFactor;
      } else {
        lerpedFrame.current = target;
      }

      const frameToDraw = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(lerpedFrame.current))
      );

      if (frameToDraw !== lastDrawnIndex.current || needsRedraw.current) {
        drawFrame(frameToDraw);
        needsRedraw.current = false;
      }

      animationFrameId.current = requestAnimationFrame(loop);
    };

    animationFrameId.current = requestAnimationFrame(loop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [drawFrame, totalFrames]);

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const rawProgress = -rect.top / totalScrollable;
      const clampedProgress = Math.min(1, Math.max(0, rawProgress));

      const targetIdx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.floor(clampedProgress * (totalFrames - 1)))
      );

      targetFrameIndex.current = targetIdx;
      setCurrentProgress(clampedProgress);
      setCurrentFrameDisplay(targetIdx + 1);

      const chapterIdx = chapters.findIndex(
        (sec) => clampedProgress >= sec.range[0] && clampedProgress <= sec.range[1]
      );
      if (chapterIdx !== -1) {
        setActiveChapter(chapterIdx);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [chapters, totalFrames]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clampedProgress = Math.min(1, Math.max(0, latest));
    const targetIdx = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(clampedProgress * (totalFrames - 1)))
    );

    targetFrameIndex.current = targetIdx;
    setCurrentProgress(clampedProgress);
    setCurrentFrameDisplay(targetIdx + 1);

    const chapterIdx = chapters.findIndex(
      (sec) => clampedProgress >= sec.range[0] && clampedProgress <= sec.range[1]
    );
    if (chapterIdx !== -1 && chapterIdx !== activeChapter) {
      setActiveChapter(chapterIdx);
    }
  });

  const scrollToChapter = (startProgress: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = containerTop + containerHeight * startProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <>
      <Preloader
        progress={Math.min(100, (loadedCount / totalFrames) * 100)}
        isLoaded={isReady}
        totalFrames={totalFrames}
        loadedFrames={loadedCount}
      />

      {/* Sticky Scrollytelling Hero (100vh sticky container + 300vh scroll track) */}
      <div
        id={scrollCanvas.sectionId}
        ref={containerRef}
        className="relative w-full bg-bg-dark select-none"
        style={{ height: `${scrollCanvas.scrollHeightVh}vh`, position: "relative" }}
      >
        <div
          className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center z-10"
          style={{ position: "sticky", top: 0, height: "100vh", width: "100%" }}
        >
          {/* Full-bleed HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            className="w-full h-full pointer-events-none block"
            style={{ backgroundColor: theme.canvasBackground }}
          />

          {/* Warm Obsidian Vignette Gradients */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-bg-dark/80 via-transparent to-bg-dark/60" />
          <div className="absolute inset-0 pointer-events-none hidden md:block bg-gradient-to-r from-bg-dark/70 via-transparent to-bg-dark/40" />

          {/* Initial Opening Title (0% - 7% scroll) */}
          <motion.div
            animate={{
              opacity: currentProgress < 0.07 ? 1 : 0,
              y: currentProgress < 0.07 ? 0 : -24,
              pointerEvents: currentProgress < 0.07 ? "auto" : "none",
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-24 sm:bottom-28 left-6 right-6 sm:left-12 md:left-20 max-w-2xl z-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-bg-primary/90 text-ink-primary border border-loom-border text-[11px] font-mono tracking-[0.08em] uppercase mb-5">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>{scrollCanvas.overlayHero.badge}</span>
            </div>

            <h1 className="text-fluid-hero text-bg-primary mb-4">
              {scrollCanvas.overlayHero.headline}
            </h1>

            <p className="text-sm sm:text-base text-bg-primary/85 leading-relaxed max-w-xl mb-6">
              {scrollCanvas.overlayHero.description}
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-bg-primary/90 tracking-[0.12em] uppercase">
              <span className="hidden sm:inline">
                {scrollCanvas.overlayHero.scrollCtaDesktop}
              </span>
              <span className="sm:hidden">
                {scrollCanvas.overlayHero.scrollCtaMobile}
              </span>
              <ChevronDown className="w-4 h-4 text-secondary animate-bounce" />
            </div>
          </motion.div>

          {/* Floating Warm-Parchment Narrative Cards (3 Micro-Beats) */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-end sm:justify-center pb-24 sm:pb-0 px-4 sm:px-12 md:px-20 z-20">
            <div className="w-full max-w-md sm:max-w-lg pointer-events-auto">
              <AnimatePresence mode="wait">
                {chapters.map((sec, idx) => {
                  const minRange = idx === 0 ? 0.07 : sec.range[0];
                  const isVisible =
                    currentProgress >= minRange && currentProgress <= sec.range[1];
                  if (!isVisible) return null;

                  const IconComponent = ICON_MAP[sec.icon];

                  return (
                    <motion.article
                      key={`beat-${idx}`}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                      }}
                      exit={{
                        opacity: 0,
                        y: -20,
                        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                      }}
                      className="parchment-panel p-6 sm:p-8 relative overflow-hidden"
                    >
                      {/* Top Woven Aguayo Pattern Accent */}
                      <div className="pattern-aguayo-stripe absolute top-0 left-0 right-0" />

                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill bg-primary-subtle text-primary text-[10px] font-mono font-medium tracking-[0.08em] uppercase">
                          <IconComponent className="w-3.5 h-3.5" />
                          {sec.beat}
                        </span>
                        <span className="text-[11px] font-mono text-tertiary font-medium tracking-[0.06em]">
                          {sec.metric}
                        </span>
                      </div>

                      <p className="text-[11px] font-mono tracking-[0.1em] uppercase text-ink-secondary mb-1.5">
                        {sec.tagline}
                      </p>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary leading-tight mb-2">
                        {sec.headline}
                      </h2>

                      <p className="text-xs font-mono text-kantuta font-semibold mb-3 tracking-[0.04em]">
                        {sec.subtext}
                      </p>

                      <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                        {sec.description}
                      </p>

                      <div className="pt-3 border-t border-loom-border flex items-center justify-between text-[11px] font-mono text-ink-secondary gap-3">
                        <span className="text-tertiary font-medium uppercase tracking-[0.08em]">
                          {sec.badge}
                        </span>
                        <span className="text-right truncate">{sec.highlight}</span>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Debug Inspector Panel (optional via env) */}
          {debugMode && (
            <div className="absolute top-24 right-4 sm:right-12 w-48 z-30 pointer-events-none">
              <div className="parchment-panel p-3 text-[10px] font-mono space-y-1.5 text-ink-primary">
                <div className="text-primary font-semibold uppercase tracking-widest">
                  Inspector de desplazamiento
                </div>
                <div className="flex justify-between">
                  <span>Progreso</span>
                  <span>{Math.round(currentProgress * 100)}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Fotograma</span>
                  <span>
                    {String(currentFrameDisplay).padStart(3, "0")} / {totalFrames}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom HUD: Beat Navigation & Progress */}
          <div className="absolute bottom-6 sm:bottom-8 left-6 right-6 sm:left-12 sm:right-12 flex items-center justify-between gap-4 z-30 pointer-events-auto">
            <div className="flex items-center gap-2 sm:gap-3 bg-bg-primary/90 backdrop-blur-md px-3.5 py-2 rounded-pill border border-loom-border shadow-md">
              {chapters.map((sec, idx) => {
                const isActive =
                  currentProgress >= sec.range[0] && currentProgress <= sec.range[1];
                return (
                  <button
                    key={`beat-dot-${idx}`}
                    onClick={() => scrollToChapter(idx === 0 ? 0.08 : sec.range[0] + 0.02)}
                    className="group flex items-center gap-1.5 py-0.5 focus:outline-none"
                    title={sec.headline}
                  >
                    <div
                      className={`h-2 rounded-pill transition-all duration-300 ease-loom ${
                        isActive
                          ? "w-7 bg-primary"
                          : "w-2 bg-ink-secondary/30 group-hover:bg-ink-secondary/60"
                      }`}
                    />
                    <span
                      className={`hidden md:inline text-[10px] font-mono tracking-[0.08em] uppercase transition-colors ${
                        isActive ? "text-ink-primary font-semibold" : "text-ink-secondary"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-bg-dark/70 backdrop-blur-sm text-[11px] font-mono text-bg-primary/85 tracking-[0.1em] uppercase">
              <span>{scrollCanvas.topHudSubtitle}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
