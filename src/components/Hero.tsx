"use client";

import { motion } from "motion/react";
import { ArrowDown, Download, Sparkles, Star } from "lucide-react";
import { profile, heroMetrics } from "@/data/portfolio";
import { CountUp } from "./ui/CountUp";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-28 lg:pt-36"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute inset-0 -z-10 gridline opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

      <div className="container-px">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-2"
            >
              <span className="chip">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open for retainers & freelance · {profile.city}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-6 font-display text-[2rem] font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-5xl sm:leading-[1.02] md:text-6xl lg:text-7xl"
            >
              I turn{" "}
              <span className="text-gradient">scroll-stop content</span> into{" "}
              <span className="relative inline-block">
                booked revenue
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  className="absolute -bottom-2 left-0 h-3 w-full text-brand-pink"
                  fill="none"
                >
                  <path
                    d="M2 9 C 80 1, 200 1, 298 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 max-w-xl text-base text-white/65 sm:mt-6 sm:text-lg md:text-xl"
            >
              I&apos;m {profile.firstName}, a Social Media Manager for real
              estate &amp; lifestyle brands. I run the strategy, the Meta Ads,
              the creative, and the creator collabs — end to end.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a href="#case-studies" className="btn-primary w-full sm:w-auto">
                See growth case studies <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={profile.resumeHref}
                download
                className="btn-ghost w-full sm:w-auto"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex items-center gap-3 text-sm text-white/60"
            >
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-brand-gold text-brand-gold"
                  />
                ))}
              </div>
              <span>
                Trusted by real estate &amp; lifestyle teams. Built one brand&apos;s
                marketing function from zero.
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4"
        >
          {heroMetrics.map((m) => (
            <div key={m.label} className="card noise group p-3 sm:p-6">
              <div className="font-display text-xl font-bold text-white sm:text-3xl md:text-4xl">
                {m.staticText ? (
                  <span className="text-gradient">{m.staticText}</span>
                ) : (
                  <CountUp
                    to={m.value}
                    decimals={m.decimals}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    className="text-gradient"
                  />
                )}
              </div>
              <p className="mt-1.5 text-xs text-white/60 sm:mt-2 sm:text-sm">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-sm lg:max-w-md">
      {/* glow */}
      <div className="absolute -inset-10 -z-10 rounded-full bg-gradient-brand opacity-30 blur-3xl" />

      {/* phone-like frame */}
      <div className="relative h-full w-full rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-3.5 shadow-[0_30px_120px_-30px_rgba(255,46,136,0.45)] sm:rounded-[2.4rem] sm:p-5">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-white/50">
          <span>● Live</span>
          <span>Vastu Vihar · Insights</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <StatTile label="Reach" value="1.4M" trend="+62%" />
          <StatTile label="Engagement" value="9.4%" trend="+3.1pp" />
          <StatTile label="CPL" value="₹38" trend="−47%" />
          <StatTile label="Bookings" value="+23%" trend="YoY" />
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            "from-pink-500 to-fuchsia-600",
            "from-amber-400 to-rose-500",
            "from-cyan-400 to-indigo-600",
            "from-violet-500 to-pink-600",
            "from-emerald-400 to-teal-500",
            "from-orange-400 to-pink-500",
          ].map((g, i) => (
            <div
              key={i}
              className={`aspect-square rounded-xl bg-gradient-to-br ${g} flex items-end justify-end p-2 text-white shadow-lg`}
            >
              <Sparkles className="h-3.5 w-3.5 opacity-90" />
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
          <div>
            <div className="font-semibold text-white">Manoj Tiwary live</div>
            <div className="text-white/50">5.2× reach lift</div>
          </div>
          <div className="rounded-full bg-brand-gold px-2.5 py-1 text-[10px] font-bold text-ink-950">
            FEATURED
          </div>
        </div>
      </div>

      {/* floating badges */}
      <div className="absolute -left-6 top-10 hidden rotate-[-8deg] rounded-2xl border border-white/10 bg-ink-900/80 p-3 backdrop-blur-xl md:block animate-float">
        <div className="text-[10px] uppercase tracking-widest text-white/50">
          Followers
        </div>
        <div className="font-display text-xl font-bold text-white">
          15.8K <span className="text-emerald-400 text-sm">+464%</span>
        </div>
      </div>
      <div className="absolute -right-6 bottom-12 hidden rotate-[6deg] rounded-2xl border border-white/10 bg-ink-900/80 p-3 backdrop-blur-xl md:block animate-float">
        <div className="text-[10px] uppercase tracking-widest text-white/50">
          Impressions
        </div>
        <div className="font-display text-xl font-bold text-white">6.7M+</div>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3">
      <div className="truncate text-[9px] uppercase tracking-widest text-white/40 sm:text-[10px]">
        {label}
      </div>
      <div className="mt-1 font-display text-lg font-bold text-white sm:text-2xl">
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-semibold text-emerald-400 sm:text-[11px]">
        {trend}
      </div>
    </div>
  );
}
