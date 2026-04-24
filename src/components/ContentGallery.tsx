"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Bookmark } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { galleryItems, type Platform, type ContentType } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Filter = "All" | Platform | ContentType;

const filters: Filter[] = [
  "All",
  "Instagram",
  "Meta Ads",
  "LinkedIn",
  "Reel",
  "Carousel",
  "Ad Creative",
  "Story",
  "Influencer",
  "Campaign",
];

export function ContentGallery() {
  const [active, setActive] = useState<Filter>("All");

  const items = useMemo(() => {
    if (active === "All") return galleryItems;
    return galleryItems.filter(
      (g) => g.platform === active || g.type === active
    );
  }, [active]);

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="container-px">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Content gallery"
            title="A feed of"
            highlight="what works."
            description="A working sample of campaigns and posts I've planned, written, shot or edited. Filter by platform or format."
          />
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                active === f
                  ? "border-transparent bg-white text-ink-950"
                  : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}
                />
                <div className="absolute inset-0 noise opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-black/40 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
                    {item.platform}
                  </span>
                  <span className="rounded-full bg-black/40 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
                    {item.type}
                  </span>
                </div>

                <div className="absolute right-3 top-3 text-3xl drop-shadow">
                  {item.emoji}
                </div>

                <div className="absolute inset-x-3 bottom-3">
                  <div className="font-display text-sm font-semibold leading-snug text-white">
                    {item.title}
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-ink-950">
                    {item.metric}
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center gap-5 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Stat icon={<Heart className="h-4 w-4" />} label="Like" />
                  <Stat
                    icon={<MessageCircle className="h-4 w-4" />}
                    label="Reply"
                  />
                  <Stat
                    icon={<Bookmark className="h-4 w-4" />}
                    label="Save"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {items.length === 0 && (
          <div className="mt-10 text-center text-sm text-white/60">
            Nothing here yet — try another filter.
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-white">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
        {icon}
      </div>
      <span className="text-[10px] uppercase tracking-widest">{label}</span>
    </div>
  );
}
