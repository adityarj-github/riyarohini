"use client";

import { motion } from "motion/react";
import { Newspaper, Mic, Award, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { pressItems, type PressItem } from "@/data/portfolio";

const kindIcon: Record<PressItem["kind"], React.ElementType> = {
  Event: Mic,
  Article: Newspaper,
  Feature: Award,
  Mention: Newspaper,
};

export function Press() {
  return (
    <section id="press" className="relative py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="Press &amp; features"
          title="Events, by-lines &"
          highlight="brand mentions."
          description="A short list of public-facing work — live activations, published features, and editorial bylines."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {pressItems.map((p, i) => {
            const Icon = kindIcon[p.kind];
            const Tag = p.href ? "a" : "div";
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <Tag
                  href={p.href}
                  target={p.href ? "_blank" : undefined}
                  rel={p.href ? "noopener noreferrer" : undefined}
                  className="card group flex h-full items-start gap-3 transition hover:border-white/25 hover:bg-white/[0.05] sm:gap-4"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-xl sm:h-12 sm:w-12 sm:text-2xl">
                    {p.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">
                        <Icon className="h-3 w-3" />
                        {p.kind}
                      </span>
                      <span className="text-xs text-white/40">{p.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-white sm:text-lg">
                      {p.title}
                    </h3>
                    <div className="mt-1 text-sm text-white/55">{p.outlet}</div>
                  </div>
                  {p.href && (
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:text-white" />
                  )}
                </Tag>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
