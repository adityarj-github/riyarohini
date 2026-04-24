"use client";

import { motion } from "motion/react";
import { Briefcase, MapPin, GraduationCap } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { experience, education } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="Track record"
          title="From newsroom to"
          highlight="growth marketing."
          description="Editorial roots, performance-marketing instincts. Each role added a layer to how I run social today."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ol className="relative space-y-6 border-l border-white/10 pl-6">
              {experience.map((exp, i) => (
                <motion.li
                  key={exp.role + exp.company}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="relative"
                >
                  <span className="absolute -left-[33px] top-2 grid h-6 w-6 place-items-center rounded-full border border-white/15 bg-ink-900">
                    <span className="h-2 w-2 rounded-full bg-gradient-brand" />
                  </span>
                  <div className="card">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-display text-lg font-semibold text-white">
                          {exp.role}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-sm text-white/60">
                          <Briefcase className="h-4 w-4" />
                          {exp.company}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-sm text-white/40">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </div>
                      </div>
                      <span className="chip whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {exp.achievements.map((a) => (
                        <li
                          key={a}
                          className="flex gap-2 text-sm leading-relaxed text-white/75"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-pink" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          <div>
            <div className="card">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-brand text-ink-950">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="font-display text-lg font-semibold text-white">
                  Education
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {education.map((e) => (
                  <div
                    key={e.school}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="text-sm font-semibold text-white">
                      {e.degree}
                    </div>
                    <div className="mt-1 text-sm text-white/60">{e.school}</div>
                    <div className="mt-1 text-xs text-white/40">{e.period}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
