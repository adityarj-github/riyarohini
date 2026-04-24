"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

type Props = {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  /** Disable the soft brand-colored glow that pulses while ticking. */
  glow?: boolean;
};

export function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.8,
  className,
  glow = true,
}: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);
  const [ticking, setTicking] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setValue(to);
      return;
    }

    setTicking(true);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const t = Math.min(elapsed / duration, 1);
      // easeOutExpo — punchy settle
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setValue(eased * to);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTicking(false);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);

  const formatted = value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span
      ref={ref}
      className={className}
      style={
        glow && ticking
          ? {
              textShadow:
                "0 0 24px rgba(255,46,136,0.35), 0 0 48px rgba(139,92,246,0.25)",
              transition: "text-shadow 400ms ease-out",
            }
          : { textShadow: "none", transition: "text-shadow 400ms ease-out" }
      }
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
