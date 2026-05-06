"use client";

import { motion } from "motion/react";
import { Target, Sparkles, Compass, Pen } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { skillCategories, certifications } from "@/data/portfolio";

const iconMap = {
  target: Target,
  sparkles: Sparkles,
  compass: Compass,
  pen: Pen,
} as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-px">
        <SectionHeading
          eyebrow="Stack"
          title="The tools, channels &"
          highlight="craft I work with."
          description="A working stack — not a list. These are the platforms, software and frameworks I use day-to-day to ship campaigns."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {skillCategories.map((cat, i) => {
            const Icon =
              iconMap[cat.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="card transition hover:border-white/20"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/5 text-white sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                    {cat.name}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-brand-pink">
                Certifications
              </div>
              <div className="mt-1 font-display text-xl font-semibold text-white">
                Formally trained in the fundamentals.
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span key={c} className="chip border-white/15 bg-white/10">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
