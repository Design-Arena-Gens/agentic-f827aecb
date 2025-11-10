"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Compass, Layers, LineChart, LucideIcon, PenTool, Sparkles, Target } from "lucide-react";
import Link from "next/link";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.7, ease: "easeOut" }
};

const strategyPillars = [
  {
    title: "Data-Directed Storytelling",
    description:
      "Translate analytics into compelling narratives that guide audiences from attention to conversion, blending performance dashboards with emotive creative." ,
    icon: LineChart
  },
  {
    title: "Immersive Brand Touchpoints",
    description:
      "Craft binge-worthy experiences across web, social, and email that reinforce positioning and expand community loyalty.",
    icon: Sparkles
  },
  {
    title: "Agile Growth Loops",
    description:
      "Iterate fast with experimentation sprints, revenue-focused KPIs, and automation that scales what works.",
    icon: Target
  }
];

const narrativePoints = [
  "Lead digital marketing specialist with a creative mindset blending campaign ideation, UX sensibility, and analytics rigor.",
  "Hands-on across paid media orchestration, lifecycle automation, CRO, and visual storytelling for cross-industry clients.",
  "Proven collaborator comfortable aligning with product, design, and executive stakeholders to deliver measurable growth."
];

const capabilityStacks = [
  {
    title: "Strategy & Insights",
    items: ["Market immersion", "Persona mapping", "Journey design", "KPI frameworks"]
  },
  {
    title: "Creative & Experience",
    items: ["Experience design", "Content direction", "Video scripting", "Brand storytelling"]
  },
  {
    title: "Growth & Automation",
    items: ["Paid media", "CRM nurture", "Marketing automation", "Conversion optimization"]
  }
];

const siteBlueprint = [
  {
    phase: "01",
    title: "Discovery & Positioning",
    details:
      "Deep-dive workshop to extract Ahmed's signature method, map audience personas, and align brand voice with business goals.",
    deliverables: ["Audience personas", "Value proposition matrix", "Experience moodboard"],
    icon: Compass
  },
  {
    phase: "02",
    title: "Experience Architecture",
    details:
      "UX blueprint translating positioning into immersive user journeys, content choreography, and conversion-focused architecture.",
    deliverables: ["Information architecture", "UX wireframes", "Messaging scaffolds"],
    icon: Layers
  },
  {
    phase: "03",
    title: "Creative Production",
    details:
      "Design system combining premium visuals, kinetic interactions, and persuasive storytelling to showcase portfolio depth.",
    deliverables: ["High-fidelity UI", "Micro-interaction specs", "Visual asset kit"],
    icon: PenTool
  },
  {
    phase: "04",
    title: "Launch & Optimization",
    details:
      "Deploy on Vercel with analytics, automation, and conversion funnels, followed by growth experiments and optimization sprints.",
    deliverables: ["Performance dashboards", "Automation workflows", "Growth experiment backlog"],
    icon: Calendar
  }
];

const experienceHighlights = [
  {
    headline: "Full-Funnel Digital Strategy",
    summary:
      "Unified paid, owned, and earned media to deliver 4.3x ROAS for a B2B SaaS brand by orchestrating nurture sequences and conversion-driven landing pages.",
    metrics: ["4.3x ROAS", "+62% SQLs", "6-week sprint"],
    tags: ["SaaS", "Automation", "CRO"]
  },
  {
    headline: "Immersive Product Launch",
    summary:
      "Produced a storytelling microsite with interactive case studies and gamified lead magnet that generated 18k qualified leads in 45 days.",
    metrics: ["18k leads", "12.7% conversion", "Global rollout"],
    tags: ["Product GTM", "Interactive", "Email"]
  },
  {
    headline: "Brand Reinvention Campaign",
    summary:
      "Repositioned a boutique agency with a cinematic web experience, AR-enhanced portfolio, and thought leadership engine delivering 3.7M impressions organically.",
    metrics: ["3.7M reach", "+214% followers", "Top-3 SERP"],
    tags: ["Brand", "Social", "SEO"]
  }
];

const credibilitySignals = [
  {
    label: "Multi-Channel Mastery",
    value: "+9 yrs",
    detail: "Paid media, CRM, automation, analytics"
  },
  {
    label: "Campaign Scale Managed",
    value: "$12M",
    detail: "Budget stewarded across growth portfolios"
  },
  {
    label: "Conversion Benchmarks",
    value: "↑ 58%",
    detail: "Average lift in qualified pipeline"
  }
];

const testimonials = [
  {
    quote:
      "Ahmed connects brand heartbeats with growth metrics. His launches are cinematic, his insights are surgical, and he elevates teams around him.",
    name: "Leila Mansour",
    role: "VP Growth, NovaReach",
    sector: "B2B SaaS"
  },
  {
    quote:
      "From UX to automation, Ahmed anticipates every touchpoint. The result? Our highest-performing campaign in years and a brand story the board loved.",
    name: "Hassan Ali",
    role: "Head of Marketing, UrbanScale",
    sector: "PropTech"
  }
];

const resourceLinks = [
  {
    title: "Download CV",
    href: "#",
    description: "Full experience timeline, certifications, and campaign archives.",
    emphasis: true
  },
  {
    title: "View Portfolio",
    href: "#",
    description: "Curated case studies across SaaS, ecommerce, and service brands.",
    emphasis: false
  }
];

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-200 shadow-highlight">
      <Icon className="h-6 w-6" strokeWidth={1.5} />
    </div>
  );
}

function HighlightTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-medium tracking-wide text-brand-200">
      {label}
    </span>
  );
}

function MetricPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1 text-center">
      <span className="text-3xl font-semibold text-brand-200">{value}</span>
      <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</span>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      <div className="noise-bg" />
      <section className="hero-spotlight relative mx-auto flex min-h-[90vh] w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-32 text-slate-100 md:px-10">
        <div className="hero-glow" />
        <div className="relative z-10 flex flex-col gap-8">
          <motion.span
            {...fadeIn}
            className="max-w-max rounded-full border border-brand-500/25 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.35em] text-brand-200"
          >
            Ahmed Elfar · Digital Marketing Specialist
          </motion.span>
          <motion.h1
            {...fadeIn}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Designing extraordinary digital experiences that convert curiosity into loyal audiences.
          </motion.h1>
          <motion.p
            {...fadeIn}
            transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
            className="max-w-3xl text-lg text-slate-300 sm:text-xl"
          >
            I blend creative direction, UX craftsmanship, and performance marketing to launch full-funnel campaigns that feel cinematic and deliver measurable growth. Every build is anchored in insight, powered by automation, and optimized for scale.
          </motion.p>
          <motion.div
            {...fadeIn}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            {resourceLinks.map((resource) => (
              <Link
                key={resource.title}
                href={resource.href}
                className={`group inline-flex items-center justify-between gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                  resource.emphasis
                    ? "bg-brand-500 text-slate-950 hover:bg-brand-400"
                    : "border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:border-brand-400 hover:text-brand-200"
                }`}
              >
                <span>{resource.title}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </motion.div>
          <motion.div
            {...fadeIn}
            transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 gap-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 sm:grid-cols-3"
          >
            {credibilitySignals.map((signal) => (
              <div key={signal.label} className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{signal.label}</span>
                <span className="text-2xl font-semibold text-brand-200">{signal.value}</span>
                <span className="text-sm text-slate-400">{signal.detail}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          About Ahmed
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article {...fadeIn} className="card flex flex-col gap-6 p-8">
            <h2 className="font-display text-3xl text-white">Purpose-Built for the Digital Marketing Specialist Role</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              My name is Ahmed Elfar, and I bring a versatile digital marketing toolkit that fuses data-driven strategy with visually captivating storytelling. I have led engagements across website design, campaign orchestration, automation, and analytics—always with a bias for performance and brand impact.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-slate-300">
              {narrativePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
          <motion.div {...fadeIn} className="card flex flex-col gap-6 p-8">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">Capabilities Map</h3>
            <div className="grid gap-6">
              {capabilityStacks.map((stack) => (
                <div key={stack.title} className="flex flex-col gap-3 rounded-2xl border border-slate-800/70 bg-slate-900/60 p-5">
                  <span className="text-lg font-semibold text-white">{stack.title}</span>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                    {stack.items.map((item) => (
                      <span key={item} className="rounded-full border border-slate-700/70 px-3 py-1">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          Strategic Pillars
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {strategyPillars.map((pillar) => (
            <motion.article
              key={pillar.title}
              {...fadeIn}
              className="card flex h-full flex-col gap-5 p-8"
            >
              <IconBadge icon={pillar.icon} />
              <h3 className="font-display text-2xl text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          Website Blueprint
        </motion.div>
        <div className="relative grid gap-6 lg:grid-cols-[320px_1fr]">
          <motion.div
            {...fadeIn}
            className="card flex flex-col gap-6 p-8"
          >
            <h2 className="font-display text-3xl text-white">Experience Roadmap</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              A four-phase build designed to deliver an extraordinary digital headquarters for Ahmed Elfar, blending immersive storytelling, interactive portfolio showcases, and conversion-ready lead funnels.
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-400">
              <HighlightTag label="Discovery" />
              <HighlightTag label="UX" />
              <HighlightTag label="Creative" />
              <HighlightTag label="Growth" />
            </div>
          </motion.div>
          <div className="card relative overflow-visible p-2">
            <div className="timeline relative ml-6 flex flex-col gap-6 py-6">
              {siteBlueprint.map((phaseItem, index) => (
                <motion.div
                  key={phaseItem.title}
                  {...fadeIn}
                  transition={{ ...fadeIn.transition, delay: 0.1 * index }}
                  className="timeline-item relative ml-10 flex flex-col gap-3 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-300">
                      {phaseItem.phase}
                    </span>
                    <span className="h-px flex-1 bg-slate-800" />
                    <IconBadge icon={phaseItem.icon} />
                  </div>
                  <h3 className="font-display text-xl text-white">{phaseItem.title}</h3>
                  <p className="text-sm text-slate-300">{phaseItem.details}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                    {phaseItem.deliverables.map((deliverable) => (
                      <span
                        key={deliverable}
                        className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1"
                      >
                        {deliverable}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          Signature Campaigns
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-3">
          {experienceHighlights.map((highlight) => (
            <motion.article key={highlight.headline} {...fadeIn} className="card flex h-full flex-col gap-6 p-8">
              <h3 className="font-display text-2xl text-white">{highlight.headline}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{highlight.summary}</p>
              <div className="flex flex-wrap gap-2">
                {highlight.tags.map((tag) => (
                  <HighlightTag key={tag} label={tag} />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-slate-800 pt-4 text-center">
                {highlight.metrics.map((metric) => (
                  <span key={metric} className="text-xs font-medium uppercase tracking-[0.25em] text-brand-300">
                    {metric}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          Proof of Impact
        </motion.div>
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <motion.article {...fadeIn} className="card flex flex-col gap-6 p-8">
            <h2 className="font-display text-3xl text-white">Growth Operating System</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Ahmed fuses marketing automation, CRO, and brand experiences into a unified operating system. This orchestrates content velocity, campaign personalization, and revenue attribution in a single loop.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {credibilitySignals.map((signal) => (
                <MetricPill key={signal.label} value={signal.value} label={signal.label} />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Platforms: HubSpot · Webflow · Figma · Meta · Google Ads · Klaviyo · GA4 · Mixpanel · Notion
            </p>
          </motion.article>
          <motion.div {...fadeIn} className="card flex flex-col gap-6 p-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="flex flex-col gap-3 border-b border-slate-800 pb-6 last:border-none last:pb-0">
                <p className="text-lg font-medium text-slate-200">“{testimonial.quote}”</p>
                <span className="text-sm text-brand-200">{testimonial.name}</span>
                <span className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {testimonial.role} · {testimonial.sector}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-28 md:px-10">
        <motion.div {...fadeIn} className="section-title">
          Let’s Build Momentum
        </motion.div>
        <motion.div {...fadeIn} className="card flex flex-col gap-8 p-10 text-center">
          <h2 className="font-display text-4xl text-white">
            Ready to architect a digital presence that feels remarkable and performs relentlessly?
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Share a project brief or scheduling link and Ahmed will engineer a roadmap in 48 hours—complete with projected milestones, success metrics, and activation ideas tailored to your market.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="mailto:hello@ahmedelfar.com"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
            >
              Start the Project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-8 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand-400 hover:text-brand-200"
            >
              Schedule Discovery Call
            </Link>
          </div>
        </motion.div>
        <footer className="mt-12 flex flex-col gap-2 text-center text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>Ahmed Elfar · Digital Marketing Specialist</span>
          <span>Based in Cairo · Available for Global Remote Engagements</span>
        </footer>
      </section>
    </main>
  );
}
