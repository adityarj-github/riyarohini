"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/portfolio";

const navLinks = [
  { label: "Strategy", href: "#strategy" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Reels", href: "#reels" },
  { label: "Proof", href: "#proof" },
  { label: "Press", href: "#press" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-ink-950/70 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      )}
    >
      <div className="container-px flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative">
            <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-brand p-[2px] shadow-[0_8px_24px_-8px_rgba(255,46,136,0.55)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-[1.06]">
              <span className="grid h-full w-full place-items-center rounded-[0.85rem] bg-ink-950">
                <span className="font-display text-lg font-black leading-none text-gradient">
                  R
                </span>
              </span>
            </span>
            <span className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-pink opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-pink ring-2 ring-ink-950" />
            </span>
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            {profile.firstName}
            <span className="text-white/40"> · {profile.shortRole}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#contact" className="btn-primary">
            Work with me <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="container-px pb-5 pt-2">
            <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-900/90 p-2 backdrop-blur-xl">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 w-full"
              >
                Work with me <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
