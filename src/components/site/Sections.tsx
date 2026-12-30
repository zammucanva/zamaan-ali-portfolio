import {
  AppWindow,
  ArrowUpRight,
  ChevronUp,
  Clapperboard,
  Megaphone,
  MessageCircle,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { CaseStudyDialog } from "@/components/site/CaseStudyDialog";
import { ProfileDownloadButton } from "@/components/site/ProfileDownload";

import { BrandLogo, useLanguage } from "@/components/site/Language";
import { Reveal } from "@/components/site/Reveal";
import {
  caseStudies,
  clients,
  type CaseStudy,
  processSteps,
  recentWork,
  services,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  workCategories,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const serviceIcons: LucideIcon[] = [Workflow, AppWindow, Megaphone, Clapperboard];

export function Section({
  id,
  number,
  label,
  title,
  children,
  className,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <section id={id} className={cn("border-b border-border py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
            <BrandLogo />
            <span className="eyebrow text-muted-foreground">Ashal Productions</span>
          </div>
          <p className="eyebrow text-brand-ink">
            {number} · {t(label)}
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.02] font-bold sm:text-6xl">
            {t(title)}
          </h2>
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}

export function StatusLabel({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium">
      <span className="size-1.5 shrink-0 rounded-full bg-primary" />
      {typeof children === "string" ? t(children) : children}
    </span>
  );
}

function ShutterPanel({
  index,
  title,
  items,
  Icon,
}: {
  index: number;
  title: string;
  items: readonly string[];
  Icon: LucideIcon;
}) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const contentId = `service-details-${index}`;
  const toggle = () => setOpen((value) => !value);

  return (
    <article
      data-open={open}
      className="shutter-panel group relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary data-[open=true]:border-primary"
    >
      {/* Shutter housing: always visible, and the control that rolls the shutter up or down. */}
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={contentId}
        aria-label={`${t(title)}: ${t(open ? "close shutter" : "open shutter")}`}
        className="relative z-20 flex h-12 w-full shrink-0 items-center justify-between border-b border-border bg-secondary px-5 text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <span className="eyebrow">0{index + 1}</span>
        <ChevronUp
          className={cn("size-4 transition-transform duration-500", open && "rotate-180")}
        />
      </button>

      <div id={contentId} className="flex flex-1 flex-col px-6 pt-7 pb-7">
        <span className="flex size-11 items-center justify-center rounded-full bg-accent text-brand-ink">
          <Icon className="size-5" />
        </span>
        <h3 className="font-display mt-5 text-2xl leading-tight font-semibold">{t(title)}</h3>
        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
              <span>{t(item)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* The rolling shutter curtain. Decorative for screen readers; tapping it opens the panel. */}
      <div
        aria-hidden
        onClick={toggle}
        className="shutter-curtain shutter-slats absolute inset-x-0 top-12 bottom-0 z-10 flex cursor-pointer flex-col justify-between px-6 pt-8"
      >
        <p className="font-display text-3xl leading-[1.05] font-bold text-foreground">{t(title)}</p>
        <div>
          <p className="eyebrow mb-4 text-muted-foreground">{t("Open")}</p>
          <div className="-mx-6 flex h-9 items-center justify-center border-t border-border bg-secondary">
            <span className="h-1 w-12 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function Services() {
  const { t } = useLanguage();
  return (
    <Section id="services" number="01" label="Services" title="What I can build for you.">
      <p className="-mt-6 mb-8 text-muted-foreground sm:-mt-8">
        {t("Hover or tap a shutter to roll it up.")}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 80} className="h-full">
            <ShutterPanel
              index={i}
              title={service.title}
              items={service.items}
              Icon={serviceIcons[i] ?? Workflow}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <Section
      id="about"
      number="02"
      label="About"
      title="A Mumbai-based builder and creator."
      className="bg-surface"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="mb-8">
            <BrandLogo prominent />
          </div>
          <p className="font-display text-2xl leading-snug sm:text-3xl">
            {t("I'm Zamaan Ali. I run")} <span className="text-brand-ink">Ashal Productions</span>{" "}
            {t("from Mumbai, building the systems and making the content, under one roof.")}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow text-muted-foreground">{t("In recent months")}</p>
          <ol className="mt-5">
            {recentWork.map((item, i) => (
              <li key={item} className="flex gap-5 border-t border-border py-5 last:border-b">
                <span className="eyebrow pt-1 text-brand-ink">0{i + 1}</span>
                <span className="text-base leading-relaxed sm:text-lg">{t(item)}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <p className="eyebrow text-muted-foreground">{t("Selected clients and partners")}</p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {clients.map((client) => (
            <li
              key={client}
              className="flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium"
            >
              {client === "Bibi Fizza Foundation" && (
                <img src="/clients/bibi-fizza-logo.jpg" alt="" className="size-7 rounded-full object-cover" />
              )}
              {client}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}


const visualGallery = [
  { src: "/visuals-cc/ai-automation.webp", label: "AI Automations" },
  { src: "/visuals-cc/animation.webp", label: "2D Animation & Motion Graphics" },
  { src: "/visuals-cc/streaming.webp", label: "Reels & Live Streaming" },
  { src: "/visuals-cc/library-app.webp", label: "Websites & Apps" },
];

export function VisualGallery() {
  const { t } = useLanguage();
  return (
    <section className="border-b border-border py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {visualGallery.map((visual, i) => (
            <Reveal key={visual.src} delay={(i % 2) * 80}>
              <figure className="group relative overflow-hidden rounded-2xl border border-border">
                <img src={visual.src} alt={t(visual.label)} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-14 font-display text-xl font-semibold text-white">
                  {t(visual.label)}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const workVisuals = ["/clients/bibi-fizza-youtube-banner.jpg", "/clients/almonji-banner.jpg", "/visuals-cc/workshop.webp", "/visuals-cc/animation.webp", "/visuals-cc/editing.webp", "/visuals-cc/medical.webp", "/visuals-cc/ai-automation.webp"];

export function Work() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<(typeof workCategories)[number]>("All");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const shown = caseStudies.filter((item) => filter === "All" || item.category === filter);

  return (
    <Section id="work" number="03" label="Selected Work" title="Real projects, honest status.">
      <div role="group" aria-label={t("Filter work by category")} className="flex flex-wrap gap-2">
        {workCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={cn(
              "h-10 rounded-full border px-4 text-sm font-medium transition-colors",
              filter === category
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary hover:text-foreground",
            )}
          >
            {t(category)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {shown.map((item, i) => {
          return (
            <Reveal key={item.title} delay={(i % 2) * 80} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card focus-within:border-primary"><img src={workVisuals[caseStudies.indexOf(item) % workVisuals.length]} alt="" loading="eager" className="aspect-[21/9] w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="eyebrow text-brand-ink">{t(item.category)}</span>
                  {item.own && (
                    <span className="eyebrow rounded-full bg-accent px-2.5 py-1 text-[0.62rem] text-accent-foreground">
                      {t(item.own)}
                    </span>
                  )}
                </div>
                <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{t(item.client)}</p>
                    <h3 className="font-display mt-1 text-2xl leading-tight font-semibold sm:text-3xl">
                      {/* The whole card opens the detail view through this stretched button. */}
                      <button
                        type="button"
                        onClick={() => setSelected(item)}
                        aria-haspopup="dialog"
                        className="cursor-pointer text-start outline-hidden after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring"
                      >
                        {t(item.title)}
                      </button>
                    </h3>
                  </div>
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    <ArrowUpRight className="size-5 rtl:-scale-x-100" />
                  </span>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {t(item.description)}
                </p>
                {item.logo && (
                  <div className="mt-5 flex items-center gap-3">
                    <img src={item.logo} alt={t(item.client)} className="size-14 rounded-full border border-border object-cover" />
                    <div className="text-sm">
                      <p className="font-semibold">{t(item.client)}</p>
                      <p className="text-muted-foreground">@bibifizza.sa.foundation · Kesar Baug Hall, Dongri, Mumbai</p>
                    </div>
                  </div>
                )}
                {item.people && (
                  <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                    {item.people.map((person) => (
                      <li key={person.name} className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                        {person.name} · {t(person.role)}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <StatusLabel>{item.status}</StatusLabel>
                  <span className="flex items-center gap-4 text-sm font-medium">
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 text-brand-ink underline-offset-4 hover:underline"
                      >
                        almonji.net
                      </a>
                    )}
                    <span className="text-muted-foreground group-hover:text-foreground">
                      {t("View details")}
                    </span>
                  </span>
                </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <CaseStudyDialog item={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}

export function Sites() {
  const { t } = useLanguage();
  return (
    <Section
      id="sites"
      number="05"
      label="My Sites"
      title="Things I've put on the internet."
      className="bg-surface"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal className="h-full">
          <a
            href="https://almonji.net"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-glow sm:p-10"
          >
            <StatusLabel>Live</StatusLabel>
            <h3 className="font-display mt-8 text-4xl font-bold sm:text-5xl">ALMONJI</h3>
            <p className="mt-4 flex-1 text-lg leading-relaxed text-muted-foreground">
              {t("Multilingual digital library with 58 books.")}
            </p>
            <span className="mt-10 inline-flex items-center gap-2 text-lg font-semibold text-brand-ink">
              almonji.net
              <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </Reveal>
        <Reveal delay={80} className="h-full">
          <article className="flex h-full flex-col rounded-2xl border border-dashed border-border bg-card p-7 sm:p-10">
            <StatusLabel>In development</StatusLabel>
            <h3 className="font-display mt-8 text-4xl font-bold sm:text-5xl">
              Know Your Pill <span className="text-muted-foreground">(KYP)</span>
            </h3>
            <p className="mt-4 flex-1 text-lg leading-relaxed text-muted-foreground">
              {t("Medical-education platform.")}
            </p>
            <span className="mt-10 text-lg font-semibold text-muted-foreground">
              {t("Coming soon")}
            </span>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}

export function Process() {
  const { t } = useLanguage();
  return (
    <Section id="process" number="07" label="Process" title="Talk. Plan. Build. Launch.">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 90} className="h-full">
              <div className="h-full border-t-2 border-primary pt-6">
                <span className="eyebrow text-muted-foreground">
                  {t("Step")} 0{i + 1}
                </span>
                <h3 className="font-display mt-4 text-4xl font-bold">{t(step.title)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{t(step.text)}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="hero-glow absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-8"><BrandLogo prominent /></div>
          <p className="eyebrow text-brand-ink">09 · {t("Contact")}</p>
          <h2 className="font-display mt-4 text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-bold">
            {t("Let's build")}
            <br />
            {t("your next system.")}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            {t("Message me on WhatsApp and tell me what you have in mind.")}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-3 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" />
              {t("Chat on WhatsApp")}
            </a>
            <span className="font-display text-2xl font-semibold sm:text-3xl">
              <bdi dir="ltr">{WHATSAPP_DISPLAY}</bdi>
            </span>
          </div>
          <p className="mt-6 inline-flex items-center gap-2.5 text-sm text-muted-foreground">
            <span className="status-dot" aria-hidden />
            {t("Usually replies on WhatsApp within a few hours")}
          </p>
          <div className="mt-8">
            <ProfileDownloadButton />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-6">
          <BrandLogo prominent />
          <p className="font-display text-lg font-semibold">Ashal Productions, {t("Mumbai")}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          Zamaan Ali · {t("Photos")}:{" "}
          <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">Pexels</a>
        </p>
      </div>
    </footer>
  );
}
