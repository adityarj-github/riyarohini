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
    <div className="border-y border-white/10 bg-ink-900/40 py-5">
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...items, ...items].map((item, i) => (
            <span
              key={i}
              className="font-display text-2xl font-semibold uppercase tracking-widest text-white/30"
            >
              {item}
              <span className="ml-12 text-brand-pink">★</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
