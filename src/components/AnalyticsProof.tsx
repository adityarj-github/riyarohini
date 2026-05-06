"use client";

import { motion } from "motion/react";
import { TrendingUp, MousePointerClick } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { CountUp } from "./ui/CountUp";

export function AnalyticsProof() {
  return (
    <section id="proof" className="relative py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="Receipts"
          title="The dashboards behind"
          highlight="the numbers."
          description="Stylised reconstructions of the live Meta Ads Manager and Instagram Insights views I report from each week."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <MetaDashboard />
          <InstagramInsights />
        </div>
      </div>
    </section>
  );
}

function MetaDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="card relative overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#1877F2] text-white font-bold text-sm">
            f
          </div>
          <div>
            <div className="text-sm font-semibold text-white">
              Meta Ads Manager
            </div>
            <div className="text-[11px] text-white/40">
              Vastu Vihar · Last 12 months
            </div>
          </div>
        </div>
        <span className="chip">Live data</span>
      </div>

      {/* KPI strip */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <KpiTile
          label="Impressions"
          big={<CountUp to={6.7} decimals={1} suffix="M" />}
          delta="+218%"
        />
        <KpiTile
          label="CPL"
          big={<><span className="opacity-60 text-base">₹</span><CountUp to={38} /></>}
          delta="−47%"
        />
        <KpiTile
          label="ROAS"
          big={<><CountUp to={5.6} decimals={1} />×</>}
          delta="+1.9×"
        />
      </div>

      {/* Chart */}
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-white/50">
          <span>Daily impressions</span>
          <span className="text-emerald-400">↗ trending up</span>
        </div>
        <Sparkline />
      </div>

      {/* Annotations */}
      <div className="mt-6 space-y-2">
        <Annotation
          icon="💡"
          label="Creative refresh"
          body="Weekly bottom-30% rotation kept CPL falling for 9 straight weeks."
        />
        <Annotation
          icon="🎯"
          label="3-layer funnel"
          body="Prospecting → 1% lookalike → lead-form remarketing."
        />
      </div>
    </motion.div>
  );
}

function InstagramInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="card relative overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-instagram text-white font-bold text-sm">
            ●
          </div>
          <div>
            <div className="text-sm font-semibold text-white">
              Instagram Insights
            </div>
            <div className="text-[11px] text-white/40">
              @vastuvihar · Last 12 months
            </div>
          </div>
        </div>
        <span className="chip">Public account</span>
      </div>

      {/* Followers chart */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-widest text-white/40">
              Followers
            </div>
            <div className="font-display text-2xl font-bold text-white sm:text-3xl">
              <CountUp to={20.8} decimals={1} suffix="K" />
            </div>
            <div className="text-[11px] text-emerald-400 sm:text-xs">
              from 2.8K · +<CountUp to={643} />% net growth
            </div>
          </div>
          <FollowerChart />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <KpiTile
          label="Reach"
          big={<><CountUp to={1.4} decimals={1} />M</>}
          delta="+62%"
        />
        <KpiTile
          label="Engagement"
          big={<><CountUp to={9.4} decimals={1} />%</>}
          delta="+3.1pp"
        />
        <KpiTile
          label="Saves"
          big={<><CountUp to={4.2} decimals={1} suffix="K" /></>}
          delta="+512%"
        />
      </div>

      <div className="mt-6 space-y-2">
        <Annotation
          icon="🎬"
          label="Reels-first"
          body="70/30 reels-to-carousels mix. Hook standard < 1.5s."
        />
        <Annotation
          icon="🗣️"
          label="Resident-told stories"
          body="UGC out-performed brand-shot video on watch-time by ~2×."
        />
      </div>
    </motion.div>
  );
}

function KpiTile({
  label,
  big,
  delta,
}: {
  label: string;
  big: React.ReactNode;
  delta: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 sm:p-3">
      <div className="truncate text-[9px] uppercase tracking-widest text-white/40 sm:text-[10px]">
        {label}
      </div>
      <div className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
        {big}
      </div>
      <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 sm:text-[11px]">
        <TrendingUp className="h-3 w-3" />
        {delta}
      </div>
    </div>
  );
}

function Annotation({
  icon,
  label,
  body,
}: {
  icon: string;
  label: string;
  body: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <span className="text-lg leading-none">{icon}</span>
      <div>
        <div className="text-xs font-semibold text-brand-pink uppercase tracking-widest">
          {label}
        </div>
        <div className="mt-0.5 text-[13px] text-white/75">{body}</div>
      </div>
    </div>
  );
}

function Sparkline() {
  // 24 fake datapoints — generally rising
  const pts = [
    20, 22, 19, 26, 28, 24, 32, 38, 36, 42, 48, 46, 55, 58, 52, 64, 70, 68, 78,
    82, 80, 88, 95, 100,
  ];
  const max = Math.max(...pts);
  const path = pts
    .map((v, i) => {
      const x = (i / (pts.length - 1)) * 100;
      const y = 100 - (v / max) * 100;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.02] p-3">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-24 w-full">
        <defs>
          <linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff2e88" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sparkline" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff2e88" />
            <stop offset="100%" stopColor="#ffb800" />
          </linearGradient>
        </defs>
        <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#sparkfill)" />
        <path d={path} stroke="url(#sparkline)" strokeWidth="1.5" fill="none" />
      </svg>
      <div className="mt-1 flex items-center justify-between text-[10px] text-white/40">
        <span>Jan</span>
        <span>Apr</span>
        <span>Jul</span>
        <span>Oct</span>
        <span>Now</span>
      </div>
    </div>
  );
}

function FollowerChart() {
  const bars = [3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16];
  const max = Math.max(...bars);
  return (
    <div className="flex h-16 items-end gap-1">
      {bars.map((b, i) => (
        <div
          key={i}
          className="w-2 rounded-sm bg-gradient-to-t from-brand-pink to-brand-purple"
          style={{ height: `${(b / max) * 100}%` }}
        />
      ))}
    </div>
  );
}
