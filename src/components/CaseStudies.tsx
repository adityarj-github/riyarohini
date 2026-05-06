"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { caseStudies, type CaseStudy } from "@/data/portfolio";

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="Growth case studies"
          title="Real campaigns. Real"
          highlight="metrics."
          description="Each of these is a working playbook I can run again. Click through for the goal, strategy, execution and results."
        />

        <div className="mt-14 space-y-6">
          {caseStudies.map((cs, i) => (
            <CaseStudyCard key={cs.slug} study={cs} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const isReverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]"
    >
      <div
        className={`grid gap-0 lg:grid-cols-12 ${
          isReverse ? "lg:[&>:first-child]:order-2" : ""
        }`}
      >
        <div
          className="relative isolate min-h-[220px] overflow-hidden p-5 sm:p-8 lg:col-span-5 lg:min-h-[420px] lg:p-10"
          style={
            study.cover.image
              ? undefined
              : {
                  backgroundImage: `linear-gradient(135deg, ${study.cover.from}, ${
                    study.cover.via ?? study.cover.from
                  }, ${study.cover.to})`,
                }
          }
        >
          {study.cover.image && (
            <>
              <Image
                src={study.cover.image}
                alt={study.client}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="-z-20 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            </>
          )}
          {!study.cover.image && <div className="absolute inset-0 -z-10 noise" />}
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
                {study.industry}
              </span>
              <span className="text-2xl drop-shadow-md sm:text-3xl lg:text-4xl">
                {study.cover.emoji}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium uppercase tracking-widest text-white/80">
                {study.period}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold leading-tight text-white drop-shadow-lg [text-wrap:balance] sm:text-3xl lg:text-4xl">
                {study.client}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="flex flex-wrap gap-2">
            {study.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Block label="Goal" body={study.goal} />
            <Block
              label="Strategy"
              items={study.strategy}
            />
            <Block label="Execution" items={study.execution} />
            <div>
              <Label>Results</Label>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3">
                {study.results.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-4"
                  >
                    <div className="font-display text-xl font-bold text-gradient sm:text-2xl">
                      {r.metric}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-white/60 sm:text-xs">{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-white/50">
              Want a deeper walk-through?
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-white transition hover:text-brand-pink"
            >
              Discuss this playbook <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-semibold uppercase tracking-widest text-brand-pink">
      {children}
    </div>
  );
}

function Block({
  label,
  body,
  items,
}: {
  label: string;
  body?: string;
  items?: string[];
}) {
  return (
    <div>
      <Label>{label}</Label>
      {body && <p className="mt-3 text-sm leading-relaxed text-white/75">{body}</p>}
      {items && (
        <ul className="mt-3 space-y-2">
          {items.map((it) => (
            <li
              key={it}
              className="flex gap-2 text-sm leading-relaxed text-white/75"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
