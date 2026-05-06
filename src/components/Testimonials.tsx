"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { testimonials } from "@/data/portfolio";

const ROTATE_MS = 8000;

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const startRef = useRef<number>(performance.now());
  const rafRef = useRef<number | null>(null);

  const n = testimonials.length;
  const t = testimonials[active];

  const goTo = (i: number) => {
    setActive(((i % n) + n) % n);
    startRef.current = performance.now();
    setProgress(0);
  };
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  useEffect(() => {
    if (!playing) return;
    startRef.current = performance.now();
    const tick = () => {
      const elapsed = performance.now() - startRef.current;
      const p = Math.min(elapsed / ROTATE_MS, 1);
      setProgress(p);
      if (p >= 1) {
        setActive((a) => (a + 1) % n);
        startRef.current = performance.now();
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing, n]);

  const initials = (name: string) =>
    name
      .split(" ")
      .map((s) => s[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      {/* ambient pink/violet halos */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-[50%] bg-gradient-brand opacity-[0.08] blur-3xl" />

      <div className="container-px">
        <SectionHeading
          eyebrow="What people say"
          title="Reviews from the"
          highlight="people I work with."
          align="center"
        />

        {/* Spotlight card */}
        <div
          className="relative mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPlaying(false)}
          onMouseLeave={() => setPlaying(true)}
        >
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-5 shadow-[0_30px_120px_-30px_rgba(255,46,136,0.35)] backdrop-blur-sm sm:rounded-[2rem] sm:p-8 lg:p-12">
            {/* Giant deco quote mark */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-1 -top-2 select-none font-display text-[100px] leading-none text-transparent sm:-left-2 sm:-top-8 sm:text-[220px] lg:-left-4 lg:-top-12 lg:text-[320px]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #ff2e88 0%, #8b5cf6 45%, #ffb800 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                opacity: 0.18,
              }}
            >
              &ldquo;
            </div>

            {/* Header row */}
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
                {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                <span className="mx-2 text-white/20">·</span>
                Social proof
              </span>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-brand-gold text-brand-gold"
                  />
                ))}
              </div>
            </div>

            {/* The quote */}
            <div className="relative mt-5 min-h-[140px] sm:mt-6 sm:min-h-[200px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-lg font-semibold leading-[1.35] text-white [text-wrap:balance] sm:text-2xl sm:leading-[1.3] md:text-3xl lg:text-4xl"
                >
                  &ldquo;{t.quote}&rdquo;
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Speaker + controls row */}
            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
              <AnimatePresence mode="wait">
                <motion.figcaption
                  key={active + "-sp"}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-center gap-3"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-brand font-display text-sm font-black text-ink-950 shadow-[0_10px_30px_-8px_rgba(255,46,136,0.6)]">
                    {initials(t.author)}
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-white">
                      {t.author}
                    </div>
                    <div className="text-xs text-white/55">{t.role}</div>
                  </div>
                </motion.figcaption>
              </AnimatePresence>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause rotation" : "Resume rotation"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  {playing ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-[1px]" />
                  )}
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/25 hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Progress rail */}
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/5">
              <div
                className="h-full bg-gradient-brand transition-[width] duration-75"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Speaker chips */}
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {testimonials.map((tt, i) => {
            const isActive = i === active;
            return (
              <button
                key={tt.author + i}
                onClick={() => goTo(i)}
                className={`group flex items-center gap-2.5 rounded-full border px-3 py-1.5 transition ${
                  isActive
                    ? "border-brand-pink/40 bg-white/[0.06]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                }`}
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full font-display text-[10px] font-black text-ink-950 transition ${
                    isActive
                      ? "bg-gradient-brand scale-110"
                      : "bg-white/70 group-hover:bg-white"
                  }`}
                >
                  {initials(tt.author)}
                </span>
                <span
                  className={`text-xs font-semibold transition ${
                    isActive ? "text-white" : "text-white/70 group-hover:text-white"
                  }`}
                >
                  {tt.author}
                </span>
                <span
                  className={`hidden text-[10px] sm:inline ${
                    isActive ? "text-brand-gold" : "text-white/40"
                  }`}
                >
                  · {tt.role.split("(")[0].trim()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
