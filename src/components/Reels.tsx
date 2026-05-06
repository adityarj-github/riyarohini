"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { reels, type Reel } from "@/data/portfolio";

/* Responsive breakpoint configs */
type BP = "sm" | "md" | "lg";
const configs: Record<
  BP,
  {
    tileW: number;
    tileH: number;
    off1X: number;
    off2X: number;
    off1Z: number;
    off2Z: number;
    off1Rot: number;
    off2Rot: number;
    off1Scale: number;
    off2Scale: number;
    stageH: number;
    showOffset2: boolean;
    iframeH: number;
  }
> = {
  sm: {
    tileW: 220,
    tileH: 460,
    off1X: 110,
    off2X: 200,
    off1Z: -80,
    off2Z: -200,
    off1Rot: 24,
    off2Rot: 40,
    off1Scale: 0.7,
    off2Scale: 0.5,
    stageH: 480,
    showOffset2: false,
    iframeH: 500,
  },
  md: {
    tileW: 280,
    tileH: 600,
    off1X: 220,
    off2X: 400,
    off1Z: -120,
    off2Z: -280,
    off1Rot: 30,
    off2Rot: 48,
    off1Scale: 0.78,
    off2Scale: 0.55,
    stageH: 620,
    showOffset2: true,
    iframeH: 640,
  },
  lg: {
    tileW: 300,
    tileH: 660,
    off1X: 300,
    off2X: 520,
    off1Z: -140,
    off2Z: -320,
    off1Rot: 32,
    off2Rot: 52,
    off1Scale: 0.8,
    off2Scale: 0.58,
    stageH: 680,
    showOffset2: true,
    iframeH: 720,
  },
};

function useBreakpoint(): BP {
  const [bp, setBp] = useState<BP>("lg");
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setBp("sm");
      else if (w < 1024) setBp("md");
      else setBp("lg");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return bp;
}

export function Reels() {
  const bp = useBreakpoint();
  const cfg = configs[bp];

  const [activeIndex, setActiveIndex] = useState<number>(
    Math.max(0, reels.findIndex((r) => r.featured))
  );
  const active = reels[activeIndex] ?? reels[0];
  const n = reels.length;

  const goTo = useCallback(
    (i: number) => setActiveIndex(((i % n) + n) % n),
    [n]
  );
  const next = useCallback(() => goTo(activeIndex + 1), [goTo, activeIndex]);
  const prev = useCallback(() => goTo(activeIndex - 1), [goTo, activeIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = document.getElementById("reels");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.6 && rect.bottom > 200;
      if (!inView) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  /* Swipe-to-advance on touch devices */
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) =>
    setTouchStart(e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const delta = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
    setTouchStart(null);
  };

  return (
    <section id="reels" className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <DynamicGlow reel={active} />

      <div className="container-px relative">
        <SectionHeading
          eyebrow="Reels"
          title="Flip through the"
          highlight="scroll-stop reel."
          description="Live Instagram reels arranged in depth. Tap a side reel, swipe, or use the arrow keys to bring it to the front."
        />

        {/* Cover-flow stage */}
        <div
          className="relative mx-auto mt-10 flex items-center justify-center sm:mt-14"
          style={{
            height: cfg.stageH,
            perspective: bp === "sm" ? 1200 : 1800,
            perspectiveOrigin: "50% 40%",
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {reels.map((reel, i) => (
            <CoverTile
              key={reel.id}
              reel={reel}
              offset={offsetFrom(i, activeIndex, n)}
              onClick={() => goTo(i)}
              cfg={cfg}
            />
          ))}

          {/* edge fades — smaller on mobile so off-stage tiles still peek */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-12 bg-gradient-to-r from-ink-950 via-ink-950/60 to-transparent sm:w-20 lg:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-12 bg-gradient-to-l from-ink-950 via-ink-950/60 to-transparent sm:w-20 lg:w-32" />

          {/* nav pills */}
          <button
            onClick={prev}
            aria-label="Previous reel"
            className="absolute left-2 top-1/2 z-40 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-900/70 text-white backdrop-blur-md transition hover:border-white/35 hover:bg-ink-900 hover:scale-105 sm:left-4 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          <button
            onClick={next}
            aria-label="Next reel"
            className="absolute right-2 top-1/2 z-40 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink-900/70 text-white backdrop-blur-md transition hover:border-white/35 hover:bg-ink-900 hover:scale-105 sm:right-4 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Active reel caption */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mx-auto mt-6 max-w-2xl px-2 text-center sm:mt-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-pink" />
                {active.featured ? "Featured" : "In rotation"}
              </span>
              <span className="chip">{active.platform}</span>
              <span className="chip text-brand-gold">{active.metric}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
              {active.title}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/65 sm:text-base">
              {active.caption}
            </p>
            {active.embedHref && (
              <a
                href={active.embedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-pink hover:text-white"
              >
                Open on {active.platform}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Progress rail */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8">
          <span className="font-mono text-[11px] text-white/40">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1.5">
            {reels.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to reel ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === activeIndex
                    ? "w-8 bg-gradient-brand sm:w-10"
                    : "w-2 bg-white/15 hover:bg-white/30"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] text-white/40">
            {String(reels.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-4 hidden items-center justify-center gap-1.5 text-[11px] text-white/35 sm:mt-6 lg:flex">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono">
            ←
          </kbd>
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono">
            →
          </kbd>
          <span className="ml-1">or click a reel to flip through</span>
        </div>
      </div>
    </section>
  );
}

function offsetFrom(i: number, active: number, n: number): number {
  let o = i - active;
  const half = Math.floor(n / 2);
  if (o > half) o -= n;
  if (o < -half) o += n;
  return o;
}

function CoverTile({
  reel,
  offset,
  onClick,
  cfg,
}: {
  reel: Reel;
  offset: number;
  onClick: () => void;
  cfg: (typeof configs)[BP];
}) {
  const abs = Math.abs(offset);
  const sign = Math.sign(offset);
  const isCenter = abs === 0;
  const isOffscreen = abs === 2 && !cfg.showOffset2;

  const translateX =
    sign * (abs === 0 ? 0 : abs === 1 ? cfg.off1X : cfg.off2X);
  const translateZ =
    abs === 0 ? 0 : abs === 1 ? cfg.off1Z : cfg.off2Z;
  const rotateY =
    -sign * (abs === 1 ? cfg.off1Rot : abs === 2 ? cfg.off2Rot : 0);
  const scale = abs === 0 ? 1 : abs === 1 ? cfg.off1Scale : cfg.off2Scale;
  const opacity = isOffscreen
    ? 0
    : abs === 0
    ? 1
    : abs === 1
    ? 0.82
    : 0.4;
  const blur = abs === 2 ? 3 : abs === 1 ? 0.5 : 0;
  const zIndex = 20 - abs;

  return (
    <motion.button
      onClick={onClick}
      aria-label={`Play ${reel.title}`}
      disabled={isCenter}
      aria-hidden={isOffscreen}
      tabIndex={isOffscreen ? -1 : 0}
      animate={{
        x: translateX,
        z: translateZ,
        rotateY,
        scale,
        opacity,
        filter: `blur(${blur}px)`,
      }}
      transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.8 }}
      style={{
        position: "absolute",
        transformStyle: "preserve-3d",
        zIndex,
        cursor: isCenter ? "default" : "pointer",
        pointerEvents: isOffscreen ? "none" : "auto",
      }}
      className="block select-none"
    >
      <TileBody reel={reel} isCenter={isCenter} cfg={cfg} />
    </motion.button>
  );
}

function TileBody({
  reel,
  isCenter,
  cfg,
}: {
  reel: Reel;
  isCenter: boolean;
  cfg: (typeof configs)[BP];
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-ink-900 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)] sm:rounded-[1.75rem]"
      style={{ width: cfg.tileW, height: cfg.tileH }}
    >
      {isCenter && (
        <div className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-gradient-brand opacity-30 blur-3xl" />
      )}

      {isCenter ? (
        <ReelMedia reel={reel} height={cfg.iframeH} />
      ) : (
        <PosterOnly reel={reel} />
      )}

      {!isCenter && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-ink-950/30" />
          <div className="absolute inset-x-3 bottom-3">
            <div className="line-clamp-2 text-xs font-semibold leading-tight text-white sm:text-sm">
              {reel.title}
            </div>
            <div className="mt-1 text-[10px] font-semibold text-brand-gold sm:text-[11px]">
              {reel.metric}
            </div>
          </div>
        </>
      )}

      {isCenter && (
        <div className="pointer-events-none absolute left-2 top-2 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-3 sm:top-3 sm:px-2.5 sm:text-[10px]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-pink opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-pink" />
          </span>
          Playing
        </div>
      )}
    </div>
  );
}

function ReelMedia({ reel, height }: { reel: Reel; height: number }) {
  if (reel.src) {
    return (
      <video
        src={reel.src}
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover"
      />
    );
  }
  if (reel.embedHref) {
    return (
      <iframe
        src={toEmbed(reel.embedHref)}
        className="block w-full"
        style={{ height, border: 0 }}
        scrolling="no"
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
        allowFullScreen
      />
    );
  }
  return <PosterOnly reel={reel} />;
}

function PosterOnly({ reel }: { reel: Reel }) {
  const { poster } = reel;
  return (
    <div
      className="grid h-full w-full place-items-center"
      style={{
        background: `linear-gradient(135deg, ${poster.from} 0%, ${
          poster.via ?? poster.from
        } 50%, ${poster.to} 100%)`,
      }}
    >
      <span className="text-5xl drop-shadow-lg sm:text-6xl">
        {reel.poster.emoji}
      </span>
    </div>
  );
}

function DynamicGlow({ reel }: { reel: Reel }) {
  const p = reel.poster;
  return (
    <>
      <motion.div
        key={reel.id + "-a"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.22 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[320px] w-[560px] -translate-x-1/2 rounded-[50%] blur-3xl sm:h-[420px] sm:w-[720px] lg:h-[520px] lg:w-[900px]"
        style={{
          background: `radial-gradient(closest-side, ${p.from}, transparent 70%)`,
        }}
      />
      <motion.div
        key={reel.id + "-b"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.16 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[260px] w-[420px] -translate-x-1/2 rounded-[50%] blur-3xl sm:h-[340px] sm:w-[560px] lg:h-[420px] lg:w-[720px]"
        style={{
          background: `radial-gradient(closest-side, ${p.to}, transparent 70%)`,
        }}
      />
    </>
  );
}

function toEmbed(href: string): string {
  if (href.includes("instagram.com")) {
    const clean = href.split("?")[0].replace(/\/$/, "");
    return `${clean}/embed`;
  }
  const shortsMatch = href.match(/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  return href;
}
