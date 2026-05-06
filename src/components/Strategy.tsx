"use client";

import { motion } from "motion/react";
import {
  Brain,
  Repeat,
  TrendingUp,
  Users,
  Filter,
  FlaskConical,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { strategyIntro, strategyPillars } from "@/data/portfolio";

const iconMap = {
  brain: Brain,
  repeat: Repeat,
  trending: TrendingUp,
  users: Users,
  funnel: Filter,
  flask: FlaskConical,
} as const;

export function Strategy() {
  return (
    <section id="strategy" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-px">
        <SectionHeading
          eyebrow="How I help the brand to grow"
          title="My strategy &"
          highlight="execution approach."
          description={strategyIntro}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {strategyPillars.map((p, i) => {
            const Icon = iconMap[p.icon] ?? Brain;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.07 }}
                className="card transition hover:-translate-y-1 hover:border-white/20"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-ink-950 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-widest text-brand-pink">
                      0{i + 1}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white sm:text-xl">
                      {p.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-white/65">
                  {p.intro}
                </p>

                <ul className="mt-4 space-y-2">
                  {p.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-white/75"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {p.outcome && (
                  <div className="mt-5 flex items-start gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white/80">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                    <span>{p.outcome}</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-brand-pink">
                The shift
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-white [text-wrap:balance] sm:text-xl md:text-2xl">
                From influencer collaboration to{" "}
                <span className="text-gradient">influencer marketing.</span>
              </div>
              <p className="mt-2 max-w-2xl text-sm text-white/60">
                A one-off reel is a collab. A planned funnel — talent picked for
                audience fit, content reused inside ads, retargeting layered on
                viewers — is marketing. That's the shift I run.
              </p>
            </div>
            <a href="#case-studies" className="btn-primary w-full justify-center sm:w-auto sm:self-auto">
              See it in a case study <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
