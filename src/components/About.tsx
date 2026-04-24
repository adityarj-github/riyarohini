"use client";

import { motion } from "motion/react";
import { Target, Sparkles, Compass, Pen } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { profile, valueProps } from "@/data/portfolio";

const icons = [Target, Sparkles, Compass, Pen];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-px">
        <SectionHeading
          eyebrow="How I help brands grow"
          title="Strategy + storytelling +"
          highlight="paid distribution."
          description={profile.pitch}
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="card group transition hover:-translate-y-1 hover:border-white/20"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-brand text-ink-950">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {v.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
