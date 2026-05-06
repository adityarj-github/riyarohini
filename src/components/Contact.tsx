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
  ArrowUpRight,
  Calendar,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/portfolio";

const SERVICES = [
  { id: "retainer", label: "Monthly retainer" },
  { id: "ads", label: "Meta Ads" },
  { id: "content", label: "Content creation" },
  { id: "influencer", label: "Influencer collab" },
  { id: "audit", label: "Audit / consult" },
] as const;

const TOTAL_SLOTS = 5;
const FILLED_SLOTS = 3;
const OPEN_SLOTS = TOTAL_SLOTS - FILLED_SLOTS;

const PROCESS = [
  { step: "01", title: "Discover", desc: "30-min call to map your funnel + goals." },
  { step: "02", title: "Strategy", desc: "Content pillars, calendar, and ads architecture." },
  { step: "03", title: "Execute", desc: "Weekly shipping, biweekly review against revenue." },
];

export function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const toggleService = (id: string) =>
    setServices((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const subject = useMemo(() => {
    const svcLabels = SERVICES.filter((s) => services.includes(s.id)).map(
      (s) => s.label
    );
    return svcLabels.length
      ? `New project — ${svcLabels.join(" + ")}`
      : "New project enquiry";
  }, [services]);

  const canSend =
    services.length > 0 && message.trim().length >= 20 && name.trim().length >= 2;
  const charLimit = 500;

  const onSend = () => {
    if (!canSend) return;
    const body = [
      `Hi Riya,`,
      "",
      message.trim(),
      "",
      "—",
      `From: ${name}${email ? ` <${email}>` : ""}`,
      `Services: ${SERVICES.filter((s) => services.includes(s.id))
        .map((s) => s.label)
        .join(", ")}`,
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
        {/* Editorial heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="chip">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Booking {OPEN_SLOTS} retainer slots · {new Date().getFullYear()}
          </span>
          <h2 className="mt-5 font-display text-[2rem] font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-5xl sm:leading-[1.02] md:text-6xl lg:text-7xl">
            Let&apos;s build your{" "}
            <span className="text-gradient">next quarter</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/65 sm:mt-5 sm:text-base md:text-lg">
            Tell me what you&apos;re working on. I reply within 24 hours with a
            two-week starter plan — no decks, just direction.
          </p>
        </motion.div>

        {/* Main split */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {/* LEFT — process + capacity */}
          <aside className="space-y-4 lg:col-span-5">
            {/* Process card */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-ink-900 via-ink-900 to-ink-950 p-6 sm:p-7">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-pink/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-purple/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
                  <Sparkles className="h-3 w-3 text-brand-gold" />
                  How we&apos;ll work
                </div>
                <ol className="mt-6 space-y-5">
                  {PROCESS.map((p) => (
                    <li key={p.step} className="flex gap-4">
                      <span className="font-display text-2xl font-black tracking-tight text-gradient">
                        {p.step}
                      </span>
                      <div className="flex-1 border-l border-white/10 pl-4">
                        <div className="text-sm font-semibold text-white">
                          {p.title}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-white/55">
                          {p.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Capacity meter */}
            <div className="rounded-[1.5rem] border border-white/10 bg-ink-950/60 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
                  Capacity
                </div>
                <span className="text-xs font-semibold text-brand-gold">
                  {OPEN_SLOTS} of {TOTAL_SLOTS} open
                </span>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {Array.from({ length: TOTAL_SLOTS }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 rounded-full ${
                      i < FILLED_SLOTS ? "bg-gradient-brand" : "bg-white/10"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-white/55">
                <Calendar className="h-3.5 w-3.5 text-brand-pink" />
                Next onboarding window —{" "}
                <strong className="text-white/85">week of May 5</strong>
              </div>
            </div>
          </aside>

          {/* RIGHT — form */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-white/10 bg-ink-950/60 p-6 backdrop-blur-xl sm:p-8">
              {/* name + email row */}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-pink/50 focus:bg-white/[0.05]"
                  />
                </Field>
                <Field label="Email">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@brand.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-pink/50 focus:bg-white/[0.05]"
                  />
                </Field>
              </div>

              {/* services */}
              <div className="mt-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
                  What do you need?
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((s) => {
                    const active = services.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        onClick={() => toggleService(s.id)}
                        className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-brand-pink/60 bg-brand-pink/15 text-white shadow-[0_0_0_1px_rgba(255,46,136,0.3)]"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {active && <Check className="mr-1 h-3 w-3" />}
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* message */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
                    The brief
                  </div>
                  <span
                    className={`font-mono text-[10px] ${
                      message.length >= 20 ? "text-brand-gold" : "text-white/30"
                    }`}
                  >
                    {message.length}/{charLimit}
                  </span>
                </div>
                <textarea
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value.slice(0, charLimit))
                  }
                  placeholder="What do you sell, who's the audience, and what number do you want to move?"
                  rows={5}
                  className="mt-3 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-brand-pink/50 focus:bg-white/[0.05]"
                />
              </div>

              {/* send row */}
              <div className="mt-5 flex flex-col-reverse items-stretch gap-3 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="text-center text-[11px] text-white/50 sm:text-left">
                  {canSend
                    ? "Looks good — opens in your email app."
                    : "Add a name, pick a service, write 20+ chars."}
                </div>
                <button
                  onClick={onSend}
                  disabled={!canSend}
                  className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition sm:w-auto ${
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
                      Send brief
                      <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Channel strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          <Channel
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}`}
          />
          <Channel
            icon={<MessageCircle className="h-4 w-4" />}
            label="WhatsApp"
            value={profile.phone}
            href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
          />
          <Channel
            icon={<Linkedin className="h-4 w-4" />}
            label="LinkedIn"
            value="riya-rohini-b4b51b248"
            href="https://www.linkedin.com/in/riya-rohini-b4b51b248/"
          />
          <Channel
            icon={<Phone className="h-4 w-4" />}
            label="Call"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
          />
        </motion.div>

        {/* Footnote */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-white/45">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-pink" />
            {profile.city}
          </span>
          <span className="text-white/20">·</span>
          <span>IST · replies within 24h</span>
          <span className="text-white/20">·</span>
          <a
            href={profile.resumeHref}
            download
            className="inline-flex items-center gap-1 text-brand-pink hover:text-white"
          >
            Grab the CV first
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Bits ---------------- */

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/45">
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Channel({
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
      className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/60 p-4 backdrop-blur-xl transition hover:border-brand-pink/40 hover:bg-white/[0.04]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-brand text-ink-950 transition group-hover:scale-110">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">
          {label}
        </span>
        <span className="block truncate text-sm font-semibold text-white">
          {value}
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-pink" />
    </a>
  );
}
