"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Linkedin,
  Send,
  Check,
  Clock,
  Sparkles,
  Download,
  ArrowUpRight,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const SERVICES = [
  { id: "retainer", label: "Monthly retainer" },
  { id: "ads", label: "Meta Ads campaign" },
  { id: "content", label: "Content creation" },
  { id: "influencer", label: "Influencer collab" },
  { id: "audit", label: "Audit / consulting" },
] as const;

const BUDGETS = [
  { id: "s", label: "< ₹50K / mo" },
  { id: "m", label: "₹50K – ₹1.5L / mo" },
  { id: "l", label: "₹1.5L+ / mo" },
  { id: "x", label: "Let's discuss" },
] as const;

const TIMELINES = [
  { id: "now", label: "ASAP" },
  { id: "q", label: "This quarter" },
  { id: "later", label: "3+ months out" },
  { id: "explore", label: "Just exploring" },
] as const;

const TOTAL_SLOTS = 5;
const FILLED_SLOTS = 3;
const OPEN_SLOTS = TOTAL_SLOTS - FILLED_SLOTS;

export function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const toggleService = (id: string) =>
    setServices((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const subject = useMemo(() => {
    const parts: string[] = ["Working together"];
    const svcLabels = SERVICES.filter((s) => services.includes(s.id)).map(
      (s) => s.label
    );
    if (svcLabels.length) parts.push(svcLabels.join(" + "));
    const b = BUDGETS.find((x) => x.id === budget);
    if (b) parts.push(b.label);
    const t = TIMELINES.find((x) => x.id === timeline);
    if (t) parts.push(t.label);
    return parts.join(" · ");
  }, [services, budget, timeline]);

  const canSend = services.length > 0 && message.trim().length >= 20;
  const charLimit = 500;
  const chars = message.length;

  const onSend = () => {
    if (!canSend) return;
    const body = [
      message.trim(),
      "",
      "— Prefilled —",
      `Services: ${
        SERVICES.filter((s) => services.includes(s.id))
          .map((s) => s.label)
          .join(", ") || "—"
      }`,
      `Budget: ${BUDGETS.find((x) => x.id === budget)?.label ?? "—"}`,
      `Timeline: ${TIMELINES.find((x) => x.id === timeline)?.label ?? "—"}`,
    ].join("\n");
    const url = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-5 sm:rounded-[2rem] sm:p-8 lg:rounded-[2.5rem] lg:p-14"
        >
          {/* ambient glows */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-pink/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-brand-purple/30 blur-3xl" />

          {/* Header */}
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-2xl">
              <span className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {OPEN_SLOTS} of {TOTAL_SLOTS} retainer slots open for{" "}
                {new Date().getFullYear()}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
                Let&apos;s plan your{" "}
                <span className="text-gradient">next social quarter</span>.
              </h2>
              <p className="mt-3 max-w-xl text-base text-white/70 sm:mt-4 sm:text-lg">
                Pick what you need, and send a note — I&apos;ll reply within 24
                hours with a 2-week starter plan.
              </p>
            </div>

            {/* Slots meter */}
            <div className="w-full rounded-2xl border border-white/10 bg-ink-950/50 p-4 backdrop-blur sm:max-w-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
                  Capacity
                </span>
                <span className="text-xs font-semibold text-brand-gold">
                  {OPEN_SLOTS} open
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {Array.from({ length: TOTAL_SLOTS }).map((_, i) => {
                  const filled = i < FILLED_SLOTS;
                  return (
                    <span
                      key={i}
                      className={`h-2 flex-1 rounded-full ${
                        filled ? "bg-gradient-brand" : "bg-white/10"
                      }`}
                    />
                  );
                })}
              </div>
              <div className="mt-3 text-[11px] text-white/50">
                {FILLED_SLOTS} retainer clients active · next onboarding week of{" "}
                <strong className="text-white/80">May 5</strong>.
              </div>
            </div>
          </div>

          {/* Main grid */}
          <div className="relative mt-10 grid gap-8 lg:grid-cols-12">
            {/* LEFT — DM composer */}
            <div className="lg:col-span-7">
              <div className="rounded-[1.75rem] border border-white/10 bg-ink-950/60 p-5 backdrop-blur-xl sm:p-6">
                {/* recipient row — DM-style header */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="relative">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-brand font-display text-sm font-black text-ink-950">
                      R
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full border-2 border-ink-950 bg-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">
                      {profile.name}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      Online · Replies in &lt;24h
                    </div>
                  </div>
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35 sm:block">
                    New message
                  </span>
                </div>

                {/* Service chips */}
                <FieldLabel n={1}>What are you looking for?</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <Chip
                      key={s.id}
                      active={services.includes(s.id)}
                      onClick={() => toggleService(s.id)}
                    >
                      {services.includes(s.id) && (
                        <Check className="mr-1 h-3 w-3" />
                      )}
                      {s.label}
                    </Chip>
                  ))}
                </div>

                {/* Budget chips */}
                <FieldLabel n={2}>Monthly budget</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <Chip
                      key={b.id}
                      active={budget === b.id}
                      onClick={() => setBudget(budget === b.id ? null : b.id)}
                    >
                      {b.label}
                    </Chip>
                  ))}
                </div>

                {/* Timeline chips */}
                <FieldLabel n={3}>Timeline</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <Chip
                      key={t.id}
                      active={timeline === t.id}
                      onClick={() =>
                        setTimeline(timeline === t.id ? null : t.id)
                      }
                    >
                      {t.label}
                    </Chip>
                  ))}
                </div>

                {/* Message */}
                <FieldLabel n={4}>Tell me about your brand</FieldLabel>
                <div className="mt-3 relative">
                  <textarea
                    value={message}
                    onChange={(e) =>
                      setMessage(e.target.value.slice(0, charLimit))
                    }
                    placeholder="What do you sell, who's the audience, and what number do you want to move? One short paragraph is enough."
                    rows={4}
                    className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-pink/50 focus:bg-white/[0.05]"
                  />
                  <div
                    className={`absolute bottom-3 right-3 text-[10px] font-mono ${
                      chars >= 20 ? "text-brand-gold" : "text-white/30"
                    }`}
                  >
                    {chars}/{charLimit}
                  </div>
                </div>

                {/* Subject-line preview */}
                <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-3">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
                    <Sparkles className="h-3 w-3 text-brand-gold" />
                    Preview — email subject
                  </div>
                  <div className="mt-1.5 truncate font-mono text-xs text-white/85">
                    {subject}
                  </div>
                </div>

                {/* Send button row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[11px] text-white/45">
                    {canSend
                      ? "Ready to send — opens your email app."
                      : "Pick a service + write a short note to send."}
                  </div>
                  <button
                    onClick={onSend}
                    disabled={!canSend}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                      canSend
                        ? "bg-white text-ink-950 hover:scale-[1.03] hover:shadow-[0_10px_40px_rgba(255,46,136,0.35)] active:scale-95"
                        : "cursor-not-allowed bg-white/10 text-white/40"
                    }`}
                  >
                    {sent ? (
                      <>
                        <Check className="h-4 w-4" /> Opening email…
                      </>
                    ) : (
                      <>
                        Send message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT — quick contact + week-1 */}
            <div className="space-y-4 lg:col-span-5">
              {/* Prefer another channel */}
              <div className="rounded-[1.75rem] border border-white/10 bg-ink-950/60 p-5 backdrop-blur-xl">
                <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
                  Prefer another channel
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <QuickChannel
                    icon={<Mail className="h-4 w-4" />}
                    label="Email"
                    value={profile.email}
                    href={`mailto:${profile.email}`}
                  />
                  <QuickChannel
                    icon={<MessageCircle className="h-4 w-4" />}
                    label="WhatsApp"
                    value={profile.phone}
                    href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
                  />
                  <QuickChannel
                    icon={<Linkedin className="h-4 w-4" />}
                    label="LinkedIn"
                    value="riya-rohini"
                    href="https://www.linkedin.com/in/riya-rohini"
                  />
                  <QuickChannel
                    icon={<Phone className="h-4 w-4" />}
                    label="Call"
                    value={profile.phone}
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60">
                  <MapPin className="h-3.5 w-3.5 text-brand-pink" />
                  Based in {profile.city}
                  <span className="mx-1 text-white/20">·</span>
                  <Clock className="h-3.5 w-3.5 text-brand-gold" />
                  IST · replies within 24h
                </div>
              </div>

              {/* Week-1 deliverables */}
              <div className="rounded-[1.75rem] border border-white/10 bg-ink-950/60 p-5 backdrop-blur-xl">
                <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-pink">
                  What lands in your inbox · Week 1
                </div>
                <ul className="mt-4 space-y-3">
                  {[
                    "Brand & competitive teardown — what's working, what isn't.",
                    "30-day content calendar with hooks, formats, and pillars.",
                    "Meta Ads account audit + a clean campaign architecture.",
                    "Weekly review cadence — metrics that map to revenue.",
                  ].map((p, i) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-snug text-white/80"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-brand text-[10px] font-black text-ink-950">
                        {i + 1}
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={profile.resumeHref}
                  download
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-pink hover:text-white"
                >
                  <Download className="h-4 w-4" /> Or grab the CV first
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Bits ---------------- */

function FieldLabel({
  n,
  children,
}: {
  n: number;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
      <span className="grid h-4 w-4 place-items-center rounded-full bg-white/10 font-mono text-[9px] text-white/70">
        {n}
      </span>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-brand-pink/50 bg-brand-pink/15 text-white shadow-[0_0_0_1px_rgba(255,46,136,0.25)]"
          : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function QuickChannel({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 transition hover:border-white/25 hover:bg-white/[0.04]"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-brand text-ink-950">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/45">
          {label}
        </span>
        <span className="block truncate text-xs font-semibold text-white">
          {value}
        </span>
      </span>
      <ArrowUpRight className="ml-auto h-4 w-4 text-white/30 transition group-hover:text-white" />
    </a>
  );
}
