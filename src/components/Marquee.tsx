"use client";

const items = [
  "META ADS",
  "INSTAGRAM GROWTH",
  "INFLUENCER COLLABS",
  "REAL ESTATE",
  "REELS & SHORT-FORM",
  "PERFORMANCE MARKETING",
  "CONTENT STRATEGY",
  "SEO COPYWRITING",
];

export function Marquee() {
  return (
    <div className="border-y border-white/10 bg-ink-900/40 py-4 sm:py-5">
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap sm:gap-12">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="font-display text-lg font-semibold uppercase tracking-widest text-white/30 sm:text-2xl"
            >
              {item}
              <span className="ml-8 text-brand-pink sm:ml-12">★</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
