import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandLogo, useLanguage } from "@/components/site/Language";
import { ProfileDownloadButton } from "@/components/site/ProfileDownload";
import { rotatingTitles, WHATSAPP_URL } from "@/data/portfolio";

const marqueeWords = ["AUTOMATE.", "CREATE.", "LAUNCH."];

export function Hero() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Motion starts only for visitors who haven't asked for reduced motion.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % rotatingTitles.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, [playing]);

  const title = rotatingTitles[index] ?? rotatingTitles[0];

  return (
    <section id="top" data-paused={!playing} className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="hero-glow absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-medium text-foreground">
          <span className="status-dot" aria-hidden />
          {t("Available for new projects")}
        </p>
        <p className="eyebrow text-brand-ink">{t("AI Automations × Apps × Animation × Content")}</p>

        <div className="relative mt-8">
          <h1 className="font-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] font-bold">
            {t("Hi, I'm")}
            <br />
            <bdi dir="ltr">Zamaan Ali.</bdi>
          </h1>

          <div className="sticker mt-8 inline-block rounded-sm bg-primary px-5 py-3 lg:absolute lg:top-2 lg:end-0 lg:mt-0 lg:max-w-[15rem] lg:px-6 lg:py-5">
            <p className="font-display text-lg leading-tight font-bold text-primary-foreground lg:text-2xl">
              {t("Ideas into systems that work.")}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6"><BrandLogo prominent /></div>
        <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-10">
          <span className="font-display text-2xl text-muted-foreground sm:text-4xl">
            {t("I am a")}
          </span>
          <span
            key={index}
            aria-hidden
            className="font-display title-in min-h-[2.4em] text-2xl font-semibold max-w-full text-brand-ink sm:min-h-0 sm:text-4xl"
          >
            {t(title)}
          </span>
          <span className="sr-only">{rotatingTitles.map(t).join(", ")}</span>
        </div>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {t(
            "I build AI automations, websites, apps, 2D animation and content systems that help brands grow, from idea to launch.",
          )}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            {t("Work with me")}
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#work"
            className="inline-flex h-14 items-center rounded-full border border-border px-7 text-base font-medium text-foreground transition-colors hover:border-primary"
          >
            {t("See selected work")}
          </a>
          <ProfileDownloadButton />
        </div>

        <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-5">
          <p className="eyebrow min-w-0 text-muted-foreground">
            {t("AI Automation × Visual Storytelling")}
          </p>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={t(playing ? "Pause animation" : "Play animation")}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-border bg-surface py-5">
        <p className="sr-only">{t("Automate. Create. Launch.")}</p>
        <div aria-hidden className="marquee-track" data-paused={!playing}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[0, 1, 2].flatMap((round) =>
                marqueeWords.map((word, i) => (
                  <span
                    key={`${round}-${t(word)}`}
                    className={`font-display px-5 text-4xl font-bold sm:text-6xl ${
                      i === 1 ? "text-brand-ink" : "text-foreground"
                    }`}
                  >
                    {t(word)}
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
