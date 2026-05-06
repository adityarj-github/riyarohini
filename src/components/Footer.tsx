import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950 py-8 sm:py-10">
      <div className="container-px flex flex-col gap-5 text-center md:flex-row md:items-center md:justify-between md:gap-6 md:text-left">
        <a href="#top" className="group flex items-center justify-center gap-3 md:justify-start">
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
          <div>
            <div className="font-display text-sm font-semibold text-white">
              {profile.name}
            </div>
            <div className="text-xs text-white/50">
              {profile.shortRole} · {profile.city}
            </div>
          </div>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="text-xs text-white/40">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
