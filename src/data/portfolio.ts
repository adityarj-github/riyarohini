export type Platform =
  | "Instagram"
  | "Meta Ads"
  | "LinkedIn"
  | "YouTube"
  | "Google Ads";

export type ContentType =
  | "Reel"
  | "Carousel"
  | "Ad Creative"
  | "Story"
  | "Live Event"
  | "Influencer"
  | "Campaign";

export const profile = {
  name: "Riya Rohini",
  firstName: "Riya",
  role: "Growth-Focused Social Media Manager",
  shortRole: "Social Media Manager",
  tagline:
    "I help real estate & lifestyle brands turn content into conversions.",
  city: "Bodhgaya, India",
  email: "riya.rohini.2003@gmail.com",
  phone: "+91 62042 69516",
  resumeHref: "/Riya_Rohini_CV.pdf",
  available: true,
  pitch:
    "I'm a Mass Communication graduate and the in-house Social Media Manager at Vastu Vihar, where I built the brand's entire digital marketing function from scratch. I obsess over the gap between scroll-stop content and pipeline — and I close it with strategy, paid Meta funnels, and creator collaborations.",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/riya-rohini-b4b51b248/" },
    { label: "Instagram", href: "https://www.instagram.com/itsriyahdump/" },
    { label: "Email", href: "mailto:riya.rohini.2003@gmail.com" },
  ],
} as const;

/* ---------------- Animated hero metrics ---------------- */
export type AnimatedMetric = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  staticText?: string;
};

export const heroMetrics: AnimatedMetric[] = [
  { value: 6.7, decimals: 1, suffix: "M+", label: "Meta Ads impressions delivered" },
  { value: 464, suffix: "%", label: "Instagram follower growth (2.8K → 15.8K)" },
  { value: 23, prefix: "+", suffix: "%", label: "Apartment bookings YoY" },
  { value: 0, staticText: "1st", label: "Marketing hire — built the function from zero" },
];

export const valueProps = [
  {
    title: "Strategy that ladders to revenue",
    body: "Every content pillar I plan maps to a sales funnel stage — awareness, consideration, or booking. No vanity posts.",
  },
  {
    title: "Meta Ads built for ROI",
    body: "I structure campaigns around audience signals, creative testing, and weekly performance reviews — not boosted posts.",
  },
  {
    title: "Influencer marketing, not just collabs",
    body: "I treat creators as a performance channel — from regional micro-creators to celebrity activations like Bhojpuri star Manoj Tiwary. Talent is selected for audience relevance, not follower count.",
  },
  {
    title: "Editorial-grade storytelling",
    body: "Trained as a journalist. Every caption, ad, and reel is researched, structured, and SEO-aware.",
  },
];

/* ---------------- Strategy & Execution Approach ---------------- */
export type StrategyPillar = {
  title: string;
  intro: string;
  points: string[];
  outcome?: string;
  icon:
    | "brain"
    | "repeat"
    | "trending"
    | "users"
    | "funnel"
    | "flask";
};

export const strategyIntro =
  "I approach social media as a full-funnel growth system — where organic content builds demand, and paid media converts it into measurable business results.";

export const strategyPillars: StrategyPillar[] = [
  {
    title: "Content built on audience psychology",
    intro:
      "Content isn't random or trend-driven alone — it's rooted in what the audience feels, needs, and responds to.",
    points: [
      "Hook-based scripting to stop the scroll",
      "Strong storytelling to retain attention",
      "Trend adaptation at the right time, not blindly",
      "Platform algorithm understanding to maximise reach",
    ],
    outcome: "Every piece of content is designed to perform — not just exist.",
    icon: "brain",
  },
  {
    title: "Consistent organic engine as the foundation",
    intro:
      "I build a strong organic presence before scaling with ads. Organic, for me, isn't vanity — it's data + trust building.",
    points: [
      "High-frequency, high-quality posting cadence",
      "Testing multiple formats — UGC, trends, informative, meme, property reels",
      "Identifying what content drives engagement and saves",
    ],
    outcome:
      "Higher engagement signals, sharper audience understanding, and warmer audiences ready for retargeting.",
    icon: "repeat",
  },
  {
    title: "Performance marketing backed by insights",
    intro:
      "Meta Ads aren't isolated campaigns — they're an extension of organic learnings.",
    points: [
      "Targeting based on real audience behaviour",
      "Continuous testing of creatives and formats",
      "Weekly optimisation and performance reviews",
      "Scaling only high-performing campaigns",
      "Reducing budget wastage through better ad-set structuring",
    ],
    outcome:
      "More leads without more budget, lower cost per lead, and ROI that compounds.",
    icon: "trending",
  },
  {
    title: "Creator-led growth strategy",
    intro:
      "Collaborations are a performance channel, not a branding line item.",
    points: [
      "Creators selected on audience relevance, not just followers",
      "Content that feels native and engaging",
      "Influencer content reused inside ads for stronger relatability",
    ],
    outcome:
      "Reach beyond the existing audience, better engagement and conversions, and real actions — clicks, visits, inquiries.",
    icon: "users",
  },
  {
    title: "Full-funnel conversion thinking",
    intro:
      "I don't stop at reach or engagement — I focus on outcomes. The system connects Content → Engagement → Retargeting → Leads.",
    points: [
      "Multiple ad formats — lead, WhatsApp, calling campaigns",
      "Branch-wise tracking for cleaner attribution",
      "Gradual budget scaling for stability",
    ],
    icon: "funnel",
  },
  {
    title: "Continuous experimentation & expansion",
    intro:
      "I actively test and expand channels to avoid dependency on a single platform.",
    points: [
      "YouTube content for long-term visibility",
      "Google Ads for diversified lead sources",
      "Informative content to build trust and authority",
    ],
    icon: "flask",
  },
];

export const skillCategories = [
  {
    name: "Paid & Performance",
    icon: "target",
    skills: [
      "Meta Ads Manager",
      "Google Ads",
      "Funnel Architecture",
      "A/B Creative Testing",
      "ROAS Tracking",
    ],
  },
  {
    name: "Content & Creative",
    icon: "sparkles",
    skills: [
      "Adobe Premiere Pro",
      "Adobe Photoshop",
      "CorelDRAW",
      "Canva",
      "Reels & Short-form Video",
    ],
  },
  {
    name: "Strategy & Brand",
    icon: "compass",
    skills: [
      "Content Calendars",
      "Influencer Marketing",
      "Integrated Marketing Comms",
      "Brand Voice & Tone",
      "Live Event Coverage",
    ],
  },
  {
    name: "Writing & SEO",
    icon: "pen",
    skills: [
      "Long-form Content",
      "SEO-driven Copywriting",
      "Editorial Research",
      "Ad Copywriting",
      "Storytelling Frameworks",
    ],
  },
];

/* ---------------- Brands / Logo wall ---------------- */
export const brands = [
  { name: "Vastu Vihar", initials: "VV", note: "Real Estate · Bodhgaya" },
  { name: "HCO Real Estate", initials: "HCO", note: "Dubai Housing" },
  { name: "PMN Patralok", initials: "PMN", note: "News" },
  { name: "Ganga Times", initials: "GT", note: "News · Bihar" },
  { name: "Technoculture", initials: "TC", note: "Building Center" },
  { name: "Manoj Tiwary", initials: "MT", note: "Brand ambassador · Bhojpuri star" },
] as const;

/* ---------------- Case Studies (with deep-dive payload) ---------------- */
export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  period: string;
  cover: { from: string; via?: string; to: string; emoji: string; image?: string };
  goal: string;
  strategy: string[];
  execution: string[];
  results: { metric: string; label: string }[];
  tags: string[];
  /* Deep dive */
  summary: string;
  context: string[];
  process: { phase: string; weeks: string; body: string }[];
  learnings: string[];
  attachments?: { label: string; href: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "vastu-vihar-meta-funnel",
    client: "Vastu Vihar (Technoculture Building Center)",
    industry: "Real Estate · Bodhgaya, India",
    period: "Jun 2024 – Present",
    cover: {
      from: "#ff2e88",
      via: "#8b5cf6",
      to: "#ffb800",
      emoji: "🏢",
      image: "/Vastu Vihar.jpeg",
    },
    goal: "Build a digital marketing function from scratch and turn social media into a primary booking channel for premium apartments.",
    strategy: [
      "Mapped the buyer journey (awareness → site visit → booking) and built a content pillar for each stage.",
      "Structured Meta Ads with separate prospecting and retargeting campaigns; weekly creative refresh cadence.",
      "Locked an organic content calendar around amenities, location proof, and resident stories.",
    ],
    execution: [
      "Designed and shipped 120+ ad creatives — graphics, video edits, and copy — using Photoshop and Canva.",
      "Coordinated influencer collaborations including a live event with Bhojpuri star Manoj Tiwary as brand ambassador.",
      "Tracked spend, CTR, CPL and ROI weekly in Excel + Meta Ads Manager dashboards.",
    ],
    results: [
      { metric: "6.7M+", label: "Meta Ads impressions" },
      { metric: "+23%", label: "Apartment bookings YoY" },
      { metric: "464%", label: "Instagram followers (2.8K → 15.8K)" },
      { metric: "1st", label: "Marketing hire — owned the full stack" },
    ],
    tags: ["Meta Ads", "Instagram", "Influencer", "Real Estate"],
    summary:
      "I joined Vastu Vihar as the company's first marketing hire. There was no playbook, no analytics stack, and no creative library. Twelve months later, social is the brand's #1 lead source and apartment bookings are up 23% YoY.",
    context: [
      "A premium apartment brand in Bodhgaya with strong on-ground reputation but near-zero digital presence.",
      "Sales relied on word-of-mouth and walk-ins. Meta Ads had been tried twice and abandoned.",
      "No internal designer, video editor, or media buyer. The role was 'do it all'.",
    ],
    process: [
      {
        phase: "Audit & strategy",
        weeks: "Weeks 1–2",
        body: "Mapped buyer personas, audited existing creative, built a 90-day content calendar around three pillars: amenity walk-throughs, location-as-lifestyle, resident proof.",
      },
      {
        phase: "Creative engine",
        weeks: "Weeks 3–6",
        body: "Built a reusable template system in Photoshop + Canva. Filmed first batch of reels on iPhone, edited in Premiere Pro. Posting cadence locked at 4–5x/week.",
      },
      {
        phase: "Paid funnel",
        weeks: "Weeks 6–10",
        body: "Architected Meta Ads in 3 layers — broad prospecting, lookalike retargeting, lead-form remarketing. Weekly creative rotation, kill/scale rules at the campaign level.",
      },
      {
        phase: "Influencer & event",
        weeks: "Months 4–8",
        body: "Brought in regional micro-creators for amenity tours; coordinated a celebrity activation with Bhojpuri star Manoj Tiwary, our brand ambassador, to spike brand authority.",
      },
      {
        phase: "Optimize & report",
        weeks: "Ongoing",
        body: "Weekly dashboards in Excel + Meta Ads Manager. Monthly executive review with CPL, ROAS and booking attribution.",
      },
    ],
    learnings: [
      "For real estate, retargeting beats prospecting on cost per qualified lead by ~3×. Allocate budget accordingly.",
      "Resident-shot user-generated content out-performs polished agency video on watch-time.",
      "A celebrity activation is only worth it if you build a 14-day post-event content arc on top.",
    ],
    attachments: [
      { label: "Yearly performance report (PDF)", href: "/An-yearly-report.pdf" },
    ],
  },
  {
    slug: "manoj-tiwary-live-activation",
    client: "Vastu Vihar × Manoj Tiwary",
    industry: "Celebrity Activation · Live Event",
    period: "2024",
    cover: {
      from: "#7c3aed",
      to: "#ff2e88",
      emoji: "🎤",
      image: "/Vastu Vihar Manoj Tiwary.jpeg",
    },
    goal: "Use a celebrity/influencer activation with brand ambassador Manoj Tiwary to spike brand authority and capture qualified leads from a single live event or reel.",
    strategy: [
      "Built a 360° pre-event content arc — teaser reels, countdown stories, and a paid awareness push.",
      "Designed live-day capture playbook for behind-the-scenes reels and stage clips, repurposable for 2 weeks post-event.",
      "Layered retargeting ads on event viewers to push site-visit bookings.",
    ],
    execution: [
      "Coordinated talent, video crew, and on-stage segments. Captured 40+ short-form assets in a single day.",
      "Pushed reels and carousels across the 14-day post-event window to maintain reach.",
    ],
    results: [
      { metric: "5.2x", label: "Reach lift vs. baseline (event week)" },
      { metric: "40+", label: "Short-form assets produced from one day" },
      { metric: "2 wks", label: "Sustained content runway post-event" },
    ],
    tags: ["Influencer", "Live Event", "Instagram", "Reels"],
    summary:
      "A single live event with Bhojpuri star and brand ambassador Manoj Tiwary became a two-week content campaign. Pre-event teasers, day-of capture, and a post-event runway turned one day of access into measurable brand lift.",
    context: [
      "Vastu Vihar wanted a high-trust signal during a launch window, not just impressions.",
      "Budget was modest — talent fee + a small crew. Everything else had to come from preparation.",
      "Single-day shoot window with no second take.",
    ],
    process: [
      {
        phase: "Pre-event content arc",
        weeks: "T-14 → T-1",
        body: "10 teaser pieces, countdown stories, and paid awareness creative. Locked the audience before the event happened.",
      },
      {
        phase: "Day-of capture",
        weeks: "Event day",
        body: "Shot list locked in advance: stage clips, BTS, talent quotes, audience reactions. 40+ raw assets banked.",
      },
      {
        phase: "Post-event runway",
        weeks: "T+1 → T+14",
        body: "Daily reel/carousel drops with retargeting ads layered on event viewers — converting attention into site visits.",
      },
    ],
    learnings: [
      "Pre-event teasers earn the right to ask for action on event day. Skip them and reach plateaus.",
      "Treat one event as a content bank for two weeks — 40 assets is the minimum to keep daily output.",
      "Retarget event viewers within 72 hours; the recall window collapses fast.",
    ],
  },
  {
    slug: "instagram-organic-engine",
    client: "Vastu Vihar — Organic Instagram Engine",
    industry: "Real Estate · Organic Growth",
    period: "2024 – 2025",
    cover: {
      from: "#f59e0b",
      to: "#dc2743",
      emoji: "📈",
      image: "/Vastu Vihar Instagram.jpeg",
    },
    goal: "Grow a real-estate Instagram from a cold 2.8K base into a brand-defining channel without relying on giveaways.",
    strategy: [
      "Anchored content on three pillars: amenity walk-throughs, location-as-lifestyle, and resident proof.",
      "Posted 4–5x per week with ruthless format testing — reels for reach, carousels for save rate.",
      "Hooked every reel in <1.5s; doubled down on top-quartile formats each month.",
    ],
    execution: [
      "Wrote, shot, edited and scheduled in-house — Premiere Pro for cuts, Canva for graphics.",
      "Maintained reply-within-an-hour DM SLA to convert engagement to site visits.",
    ],
    results: [
      { metric: "15.8K", label: "Followers (from 2.8K)" },
      { metric: "464%", label: "Net follower growth" },
      { metric: "4–5x/wk", label: "Consistent publishing cadence" },
    ],
    tags: ["Instagram", "Reels", "Organic"],
    summary:
      "Built a real-estate Instagram from 2.8K to 15.8K followers — a 464% lift — with no giveaways, no follow-loops, and no purchased growth. Pure pillar discipline + a brutal hook standard.",
    context: [
      "Starting account had a small loyal audience but flat growth and engagement under 1%.",
      "No video creator, no agency. In-house from end to end.",
    ],
    process: [
      {
        phase: "Pillar lock",
        weeks: "Month 1",
        body: "Three pillars chosen and audited: amenity walk-throughs, location-as-lifestyle, resident proof. Killed everything else.",
      },
      {
        phase: "Hook standard",
        weeks: "Month 2",
        body: "Every reel had to earn its first 1.5 seconds. Watched analytics weekly and re-shot the bottom-quartile hooks.",
      },
      {
        phase: "Cadence",
        weeks: "Ongoing",
        body: "4–5 posts per week, 70% reels / 30% carousels. DM SLA: under one hour during business hours.",
      },
    ],
    learnings: [
      "Cadence matters more than perfection. 4 decent reels a week beats 1 hero reel a month.",
      "Save-rate on carousels is the leading indicator that a pillar is working — stronger signal than likes.",
      "Real-estate audiences buy on trust, not spectacle. Resident-told stories outperform brand-told ones.",
    ],
  },
  {
    slug: "dubai-housing-seo-content",
    client: "Dubai Housing (HCO Real Estate)",
    industry: "Premium Housing · Content & SEO",
    period: "Mar – Jun 2024",
    cover: {
      from: "#0ea5e9",
      to: "#8b5cf6",
      emoji: "✍️",
      image: "/Dubai Housing.jpeg",
    },
    goal: "Produce high-volume, search-ready editorial content for a premium UAE housing portfolio.",
    strategy: [
      "Built a daily research → outline → publish workflow to hit 3+ long-form articles a day.",
      "Aligned every article to a buyer-intent keyword and a clear CTA.",
    ],
    execution: [
      "Wrote 60+ long-form (1000+ words) property pieces over the internship.",
      "Standardised an SEO checklist — H-tags, internal links, meta — for every brief.",
    ],
    results: [
      { metric: "60+", label: "Long-form articles published" },
      { metric: "3/day", label: "Sustained publishing pace" },
      { metric: "100%", label: "SEO-checklist compliance" },
    ],
    tags: ["SEO", "Long-form", "Real Estate"],
    summary:
      "Three SEO-optimized 1000-word property articles a day, every day, for an entire internship. Built the process; held the bar.",
    context: [
      "HCO Real Estate needed daily editorial coverage of premium UAE housing projects.",
      "Volume goal was high but every piece had to be ranked-ready, not just published.",
    ],
    process: [
      {
        phase: "Research stack",
        weeks: "Week 1",
        body: "Built a keyword + competitor brief template that took ~25 minutes per piece — fast enough to scale to 3/day.",
      },
      {
        phase: "Production",
        weeks: "Weeks 2–12",
        body: "3 articles per day. Outline → draft → SEO checklist → publish. Held the cadence for the full internship.",
      },
    ],
    learnings: [
      "An SEO checklist saves more time than it costs — non-negotiable below the 'publish' button.",
      "Volume is sustainable only if research is templated. Without a template, day 4 collapses.",
    ],
  },
];

/* ---------------- Reels ----------------
 * Drop mp4 files in /public/reels/ (e.g. /public/reels/amenity-walkthrough.mp4)
 * and reference them via `src`. For Instagram embeds, set `embedHref`
 * to the share URL (we render the official /embed/ iframe).
 * If neither is present we render the gradient poster only.
 */
export type Reel = {
  id: string;
  title: string;
  caption: string;
  platform: Platform;
  metric: string;
  poster: { from: string; via?: string; to: string; emoji: string };
  src?: string;
  embedHref?: string;
  featured?: boolean;
};

export const reels: Reel[] = [
  {
    id: "r1",
    title: "Vastu Vihar — featured reel",
    caption:
      "Hero reel for @vastuvihar_official — the one I'd pitch first in a pitch deck.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#ff2e88", via: "#8b5cf6", to: "#ffb800", emoji: "🏢" },
    embedHref: "https://www.instagram.com/reel/DXJzlGayNci/",
    featured: true,
  },
  {
    id: "r2",
    title: "Vastu Vihar — amenity story",
    caption: "Short-form amenity showcase cut for scroll-stop opening.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#7c3aed", to: "#ff2e88", emoji: "🎬" },
    embedHref: "https://www.instagram.com/reel/DU5lkPskpJj/",
  },
  {
    id: "r3",
    title: "Vastu Vihar — lifestyle cut",
    caption: "Location-as-lifestyle reel — sell the neighbourhood, not the unit.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#10b981", to: "#0ea5e9", emoji: "📍" },
    embedHref: "https://www.instagram.com/reel/DWJbp6bOC7h/",
  },
  {
    id: "r4",
    title: "Vastu Vihar — brand moment",
    caption: "Brand-voice reel from the content calendar.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#f59e0b", to: "#dc2743", emoji: "✨" },
    embedHref: "https://www.instagram.com/reel/DNfjrmDNJLd/",
  },
  {
    id: "r5",
    title: "Aurangabad Bihar — collab",
    caption:
      "Collaboration piece with @aurangabad_district — regional reach play.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#8b5cf6", to: "#ec4899", emoji: "🤝" },
    embedHref: "https://www.instagram.com/reel/DWgWBxHk40i/",
  },
  {
    id: "r6",
    title: "Sambodhi Retreat — brand reel",
    caption:
      "Reel produced for @sambodhiretreat — extending the content engine to a hospitality brand.",
    platform: "Instagram",
    metric: "Instagram Reel",
    poster: { from: "#0ea5e9", via: "#8b5cf6", to: "#ff2e88", emoji: "🪷" },
    embedHref: "https://www.instagram.com/reel/DMXtgl4Nqf4/",
  },
];

/* ---------------- Gallery ---------------- */
export type GalleryItem = {
  id: string;
  title: string;
  platform: Platform;
  type: ContentType;
  metric: string;
  gradient: string;
  emoji: string;
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Amenity walk-through reel — Vastu Vihar",
    platform: "Instagram",
    type: "Reel",
    metric: "182K views",
    gradient: "from-pink-500 via-fuchsia-500 to-purple-600",
    emoji: "🎬",
    image: "/Vastu Vihar.jpeg",
  },
  {
    id: "g2",
    title: "Manoj Tiwary live event — recap carousel",
    platform: "Instagram",
    type: "Carousel",
    metric: "9.4% engagement",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    emoji: "🎤",
    image: "/Vastu Vihar Manoj Tiwary.jpeg",
  },
  {
    id: "g3",
    title: "Site visit booking — Meta lead ad",
    platform: "Meta Ads",
    type: "Ad Creative",
    metric: "₹38 CPL",
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    emoji: "📲",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g4",
    title: "Festival apartment offer — retargeting set",
    platform: "Meta Ads",
    type: "Campaign",
    metric: "5.6× ROAS",
    gradient: "from-rose-500 via-red-500 to-yellow-500",
    emoji: "🏷️",
    image:
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g5",
    title: "Resident testimonial reel",
    platform: "Instagram",
    type: "Reel",
    metric: "61K reach",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    emoji: "🗣️",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g6",
    title: "Location-as-lifestyle carousel",
    platform: "Instagram",
    type: "Carousel",
    metric: "1.2K saves",
    gradient: "from-violet-500 via-purple-600 to-pink-600",
    emoji: "📍",
    image: "/Vastu Vihar Instagram.jpeg",
  },
  {
    id: "g7",
    title: "Behind-the-scenes story drop",
    platform: "Instagram",
    type: "Story",
    metric: "82% completion",
    gradient: "from-yellow-400 via-amber-500 to-pink-500",
    emoji: "📸",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g8",
    title: "Influencer collab — micro-creator hand-off",
    platform: "Instagram",
    type: "Influencer",
    metric: "+1.4K followers",
    gradient: "from-fuchsia-500 via-pink-500 to-orange-500",
    emoji: "🤝",
    image:
      "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g9",
    title: "Top-of-funnel awareness video",
    platform: "Meta Ads",
    type: "Ad Creative",
    metric: "2.1M impressions",
    gradient: "from-indigo-500 via-violet-500 to-fuchsia-600",
    emoji: "🚀",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g10",
    title: "Project launch — multi-format push",
    platform: "Meta Ads",
    type: "Campaign",
    metric: "23% bookings lift",
    gradient: "from-pink-600 via-rose-500 to-amber-400",
    emoji: "🏗️",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g11",
    title: "LinkedIn brand authority post",
    platform: "LinkedIn",
    type: "Carousel",
    metric: "12K impressions",
    gradient: "from-sky-500 via-blue-600 to-indigo-700",
    emoji: "💼",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=70",
  },
  {
    id: "g12",
    title: "Live event — same-day reel cut",
    platform: "Instagram",
    type: "Live Event",
    metric: "5.2× reach lift",
    gradient: "from-red-500 via-pink-500 to-purple-600",
    emoji: "🔴",
    image: "/Vastu Vihar Manoj Tiwary.jpeg",
  },
];

export const experience = [
  {
    role: "Social Media Manager",
    company: "Vastu Vihar (Technoculture Building Center Pvt. Ltd)",
    period: "Jun 2024 — Present",
    location: "Bodhgaya, India",
    achievements: [
      "Built the brand's digital marketing function from scratch as the company's first hire in this role.",
      "Delivered 6.7M+ impressions on Meta Ads and lifted apartment bookings 23% YoY.",
      "Grew Instagram from 2.8K to 15.8K followers (+464%) with a research-led content calendar.",
      "Owned creator partnerships, including live event coverage with Bhojpuri star and brand ambassador Manoj Tiwary.",
      "Tracked spend, CTR, CPL and ROI weekly in Excel + Meta Ads Manager.",
    ],
  },
  {
    role: "Content Writer Intern",
    company: "Dubai Housing (HCO Real Estate)",
    period: "Mar 2024 — Jun 2024",
    location: "New Delhi, India",
    achievements: [
      "Published 3+ long-form (1000+ word) articles daily on premium housing projects.",
      "Built an SEO research workflow that kept every article keyword- and intent-aligned.",
    ],
  },
  {
    role: "Journalism Intern",
    company: "PMN Patralok",
    period: "Jan 2024 — Mar 2024",
    location: "Remote",
    achievements: [
      "Researched and wrote breaking news + features on regional and social-media topics.",
      "Sharpened editorial judgement and reporting under daily deadlines.",
    ],
  },
  {
    role: "Content Writer",
    company: "Ganga Times",
    period: "Jun 2023 — Mar 2024",
    location: "Gaya, Bihar (Remote)",
    achievements: [
      "Wrote and published news features for a regional outlet — early proof of editorial range.",
    ],
  },
];

/* ---------------- Testimonials + featured video ---------------- */
export const featuredVideo = {
  title: "How Riya rebuilt our Instagram pipeline",
  speaker: "Project Lead",
  org: "Vastu Vihar",
  duration: "1:42",
  // Drop a real Loom / YouTube embed URL here when ready.
  videoUrl: "",
  poster: { from: "#ff2e88", via: "#8b5cf6", to: "#ffb800" },
};

export const testimonials = [
  {
    quote:
      "Riya took our Instagram from a side project to our most reliable lead source. She thinks like a marketer, not just a content creator.",
    author: "Project Lead",
    role: "Vastu Vihar",
  },
  {
    quote:
      "Coordinated a celebrity activation with Manoj Tiwary end-to-end — pre-event teasers, live capture, and weeks of post-event reach. The kind of work that usually needs a full agency.",
    author: "Marketing Stakeholder",
    role: "Vastu Vihar",
  },
  {
    quote:
      "Hit a 1000-word, SEO-ready article 3x a day — every day — without dropping quality. Rare combination.",
    author: "Editor",
    role: "Dubai Housing (HCO Real Estate)",
  },
];

/* ---------------- Press / Features ---------------- */
export type PressItem = {
  title: string;
  outlet: string;
  date: string;
  kind: "Event" | "Article" | "Feature" | "Mention";
  href?: string;
  emoji: string;
};

export const pressItems: PressItem[] = [
  {
    title: "Live coverage with Bhojpuri star Manoj Tiwary at Vastu Vihar",
    outlet: "Vastu Vihar · Live Event",
    date: "2024",
    kind: "Event",
    emoji: "🏏",
  },
  {
    title: "60+ long-form features for premium UAE housing",
    outlet: "HCO Real Estate · Dubai Housing",
    date: "Mar — Jun 2024",
    kind: "Article",
    emoji: "✍️",
  },
  {
    title: "Breaking news & social-media-trend reporting",
    outlet: "PMN Patralok",
    date: "Jan — Mar 2024",
    kind: "Article",
    emoji: "📰",
  },
  {
    title: "Regional news features",
    outlet: "Ganga Times · Gaya, Bihar",
    date: "2023 — 2024",
    kind: "Feature",
    emoji: "🗞️",
  },
];

/* ---------------- Before / After creatives ---------------- */
export const beforeAfter = {
  title: "Same project. Same budget. Different creative.",
  description:
    "Drag the slider — left is the original property creative we replaced; right is the rebuilt version that moved CPL from ₹118 to ₹38.",
  before: {
    label: "Before",
    headline: "BEAUTIFUL APARTMENTS\nNEW LAUNCH 2024",
    sub: "Call us for site visit — limited offer",
    bg: "linear-gradient(180deg,#5a6168 0%,#3a3f44 100%)",
    badge: "Original",
  },
  after: {
    label: "After",
    headline: "Live where Bodhgaya wakes up.",
    sub: "Owner-occupied · 60+ residents · From ₹38L · Site visits this Sunday.",
    bg: "linear-gradient(135deg,#ff2e88 0%,#8b5cf6 50%,#ffb800 100%)",
    badge: "Rebuilt",
  },
  metrics: [
    { value: "₹38", label: "CPL after (vs ₹118 before)" },
    { value: "3.1×", label: "CTR lift" },
    { value: "+62%", label: "Lead-form completion" },
  ],
};

/* ---------------- Blog ---------------- */
export type PostSection =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; author?: string }
  | { type: "callout"; title: string; body: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  cover: { from: string; via?: string; to: string; emoji: string };
  tags: string[];
  sections: PostSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "real-estate-instagram-playbook",
    title: "The 3-pillar Instagram playbook I use to grow real estate brands",
    excerpt:
      "How I grew a property brand from 2.8K to 15.8K followers — without giveaways, follow-loops or paid growth — using just three content pillars.",
    publishedAt: "2026-03-12",
    readingTime: "6 min read",
    cover: { from: "#ff2e88", to: "#8b5cf6", emoji: "🏢" },
    tags: ["Instagram", "Real Estate", "Organic"],
    sections: [
      {
        type: "paragraph",
        text: "Most real estate accounts post like brochures: drone shots, floor plans, the occasional festival greeting. They get the engagement of a brochure too. Here's the three-pillar system I use instead — the one that took Vastu Vihar from 2.8K to 15.8K followers in twelve months.",
      },
      { type: "heading", text: "Pillar 1 — Amenity walk-throughs" },
      {
        type: "paragraph",
        text: "Show, don't tell. A 30-second handheld reel walking through the gym, the rooftop, the kid's play area beats any photo carousel. It works because it's the closest thing to a site visit your audience can have at 11pm on a Tuesday.",
      },
      { type: "heading", text: "Pillar 2 — Location as lifestyle" },
      {
        type: "paragraph",
        text: "Don't sell the apartment. Sell the life around it — the morning chai 50m away, the walk to school, the temple on the corner. Buyers buy a neighbourhood; you're just selling the address.",
      },
      { type: "heading", text: "Pillar 3 — Resident proof" },
      {
        type: "paragraph",
        text: "Brand-told stories underperform resident-told ones every time. A 60-second clip of a real owner saying 'we moved in eight months ago' is worth ten polished testimonials.",
      },
      {
        type: "callout",
        title: "Cadence > perfection",
        body: "4 decent reels a week beats 1 hero reel a month. Audiences punish silence faster than they punish 'meh'.",
      },
      { type: "heading", text: "What to measure" },
      {
        type: "list",
        items: [
          "Save rate on carousels — leading indicator that a pillar is working.",
          "Watch-time at 3 seconds and 15 seconds — tells you the hook is/isn't earning.",
          "DM volume per week — the actual lead funnel for real estate.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-funnel-real-estate",
    title: "How I architect a Meta Ads funnel for property launches",
    excerpt:
      "The 3-layer Meta Ads structure — prospecting, retargeting, lead-form remarketing — that took CPL from ₹118 to ₹38 for Vastu Vihar.",
    publishedAt: "2026-02-26",
    readingTime: "8 min read",
    cover: { from: "#7c3aed", to: "#ff2e88", emoji: "📲" },
    tags: ["Meta Ads", "Funnel", "Real Estate"],
    sections: [
      {
        type: "paragraph",
        text: "The 'boost post' button is where small real-estate brands burn money. Not because boosting is bad, but because it isn't a funnel. Here's the three-layer structure I run instead.",
      },
      { type: "heading", text: "Layer 1 — Broad prospecting" },
      {
        type: "paragraph",
        text: "Open targeting, video-first creative, optimized for Thruplay. Job is single: introduce the brand to people who'd never seek you out. Don't expect leads here — expect attention.",
      },
      { type: "heading", text: "Layer 2 — Lookalike + interest retargeting" },
      {
        type: "paragraph",
        text: "1% lookalikes built from page engagers and video-viewers from Layer 1, plus a curated interest stack. Carousel and lead-form creatives. This is where the math starts working.",
      },
      { type: "heading", text: "Layer 3 — Lead-form remarketing" },
      {
        type: "paragraph",
        text: "Anyone who opened the lead form but didn't submit gets a 7-day window of low-budget retargeting with a different creative angle (urgency, social proof, an objection answer). For real estate this layer alone often returns 3× ROAS.",
      },
      {
        type: "callout",
        title: "Kill rule",
        body: "If a creative doesn't beat the campaign median CPL inside 72 hours, it's gone. No 'let's give it more data.'",
      },
    ],
  },
  {
    slug: "celebrity-collab-without-burning-budget",
    title: "How to do a celebrity collab without burning your whole budget",
    excerpt:
      "We brought Bhojpuri star Manoj Tiwary, our brand ambassador, to a Vastu Vihar event. The trick wasn't the booking — it was building a 14-day content runway around it.",
    publishedAt: "2026-02-08",
    readingTime: "5 min read",
    cover: { from: "#f59e0b", to: "#dc2743", emoji: "🎤" },
    tags: ["Influencer", "Live Event", "Strategy"],
    sections: [
      {
        type: "paragraph",
        text: "Most brands book a celebrity, post one carousel, and wonder where the ROI went. The booking is 20% of the work. Here's the other 80%.",
      },
      { type: "heading", text: "Pre-event: 14 days of teasers" },
      {
        type: "paragraph",
        text: "10 pieces of content — countdown stories, talent intro reels, a paid awareness push. You're paying for the celebrity's authority; the audience needs to know they're coming.",
      },
      { type: "heading", text: "Event day: bank 40+ assets" },
      {
        type: "paragraph",
        text: "Stage clips, BTS, talent quotes, audience reactions. Lock the shot list before the event. You will not get a second take.",
      },
      { type: "heading", text: "Post-event: 14-day runway" },
      {
        type: "paragraph",
        text: "Daily reel/carousel drops + retargeting ads on event viewers. The recall window collapses inside a week — move fast.",
      },
    ],
  },
  {
    slug: "creative-testing-cadence",
    title: "Why your Meta Ads need a weekly creative refresh (and how to actually do it)",
    excerpt:
      "Creative fatigue is the silent CPL killer. Here's the lightweight refresh cadence I use to keep accounts compounding.",
    publishedAt: "2026-01-20",
    readingTime: "4 min read",
    cover: { from: "#0ea5e9", to: "#8b5cf6", emoji: "🎨" },
    tags: ["Meta Ads", "Creative", "Process"],
    sections: [
      {
        type: "paragraph",
        text: "Creative fatigue is the most common reason a 'working' Meta account quietly stops working. The fix isn't bigger budgets — it's a small, repeatable refresh ritual.",
      },
      { type: "heading", text: "The Friday review" },
      {
        type: "paragraph",
        text: "Every Friday: rank live creatives by CPL. Bottom 30% goes off, top 30% gets a variant. Middle 40% holds.",
      },
      { type: "heading", text: "The Monday ship" },
      {
        type: "paragraph",
        text: "Monday morning: ship the variants and a single net-new creative angle. Two hours of work, every week, forever.",
      },
      {
        type: "callout",
        title: "Variant ≠ rebrand",
        body: "A new hook, a new headline, a new opening frame. Not a fresh shoot. Discipline beats ambition.",
      },
    ],
  },
  {
    slug: "brief-template-i-use",
    title: "The 1-page creative brief I use for every campaign",
    excerpt:
      "Stop briefing in DMs and Google docs. Here's the one-page template I copy-paste into every campaign — and why each section matters.",
    publishedAt: "2025-12-30",
    readingTime: "3 min read",
    cover: { from: "#fb7185", to: "#a855f7", emoji: "📋" },
    tags: ["Process", "Templates", "Creative"],
    sections: [
      {
        type: "paragraph",
        text: "If you can't fit a campaign brief on one page, you don't have a campaign — you have a wishlist. This is the template I run.",
      },
      { type: "heading", text: "The eight lines" },
      {
        type: "list",
        items: [
          "Goal (one sentence, with a number).",
          "Audience (one sentence, with a behaviour).",
          "Insight (the thing the audience secretly believes).",
          "Promise (what the brand will do for them).",
          "Format (reel, carousel, lead-form, etc.).",
          "Hook (the literal first 1.5 seconds).",
          "CTA (the literal words on the button).",
          "KPI (CPL, CTR, save-rate — pick one).",
        ],
      },
      {
        type: "callout",
        title: "If a line is hard to fill",
        body: "That's the one you haven't thought through. Don't ship until it's written.",
      },
    ],
  },
];

export const certifications = [
  "Fundamentals of Social Media Advertising",
  "Integrated Marketing Communication",
  "Basic Elements of Design",
];

export const education = [
  {
    school: "Doon Business School, Dehradun",
    degree: "B.A. Mass Communication & Journalism",
    period: "2021 — 2024",
  },
  {
    school: "Delhi Public School, Gaya",
    degree: "Class 12 (Humanities) — 92%",
    period: "2018 — 2020",
  },
];

export const SITE_URL = "https://riyarohini.com";
