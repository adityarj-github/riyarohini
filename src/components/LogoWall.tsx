"use client";

import { motion } from "motion/react";
import { brands } from "@/data/portfolio";

const row = [...brands];
const rowA = [...row, ...row];
const rowB = [...row.slice().reverse(), ...row.slice().reverse()];

export function LogoWall() {
  return (
    <section id="brands" className="relative py-20 sm:py-28">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="chip">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-pink" />
            Brands &amp; teams
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Shipped across{" "}
            <span className="text-gradient">real estate, editorial &amp; live</span>.
          </h2>
          <p className="mt-4 text-white/60">
            A short list of the brands and publications whose work I&apos;ve owned
            end-to-end — strategy, creative, and media.
          </p>
        </motion.div>

        <div
          className="relative mt-12 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0, black 10%, black 90%, transparent 100%)",
          }}
        >
          <MarqueeRow direction="left" data={rowA} speed={48} />
          <div className="h-4" />
          <MarqueeRow direction="right" data={rowB} speed={62} />
        </div>
      </div>
    </section>
  );
}

function MarqueeRow({
  direction,
  data,
  speed,
}: {
  direction: "left" | "right";
  data: typeof rowA;
  speed: number;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max gap-4"
        style={{
          animation: `${direction === "left" ? "marquee" : "marquee-reverse"} ${speed}s linear infinite`,
        }}
      >
        {data.map((b, i) => (
          <LogoTile key={`${b.name}-${i}`} b={b} />
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </div>
  );
}

function LogoTile({
  b,
}: {
  b: { name: string; initials: string; note: string };
}) {
  return (
    <div className="group relative flex h-16 min-w-[180px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-3 transition hover:border-white/25 hover:bg-white/[0.05] sm:h-20 sm:min-w-[240px] sm:px-4">
      <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-brand opacity-0 blur-xl transition group-hover:opacity-20" />
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-brand font-display text-sm font-black text-ink-950 shadow-[0_6px_24px_-8px_rgba(255,46,136,0.6)] transition group-hover:scale-105">
        {b.initials}
      </div>
      <div className="min-w-0">
        <div className="truncate font-display text-sm font-semibold text-white">
          {b.name}
        </div>
        <div className="truncate text-[11px] text-white/45">{b.note}</div>
      </div>
    </div>
  );
}
