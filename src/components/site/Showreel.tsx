import { AppWindow, Clapperboard, Pause, Play, Volume2, VolumeX, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { logos, useLanguage } from "@/components/site/Language";
import { Reveal } from "@/components/site/Reveal";
import {
  SHOWREEL_SCENE_SECONDS,
  SHOWREEL_VIDEO_SRC,
  showreelScenes,
  type ShowreelScene,
} from "@/data/portfolio";

// Scene 0 is the logo poster; the rest are the service scenes.
const SCENE_COUNT = showreelScenes.length + 1;
const MONTAGE_SECONDS = SCENE_COUNT * SHOWREEL_SCENE_SECONDS;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

function SceneArt({ kind }: { kind: ShowreelScene["kind"] }) {
  if (kind === "automation") {
    return (
      <div className="relative flex w-full max-w-64 items-center justify-between">
        <span className="absolute inset-x-6 top-1/2 h-px bg-border" />
        <span className="reel-flow absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-primary shadow-glow" />
        {[0, 1, 2].map((node) => (
          <span
            key={node}
            className="relative flex size-14 items-center justify-center rounded-2xl border border-border bg-card text-brand-ink sm:size-16"
          >
            <Workflow className="size-6" />
          </span>
        ))}
      </div>
    );
  }
  if (kind === "animation") {
    return (
      <div className="flex flex-col items-center gap-3">
        <span className="reel-bob relative flex size-24 items-center justify-center gap-4 rounded-full bg-primary sm:size-28">
          <span className="reel-blink h-4 w-2.5 rounded-full bg-primary-foreground" />
          <span className="reel-blink h-4 w-2.5 rounded-full bg-primary-foreground" />
        </span>
        <span className="h-2 w-20 rounded-full bg-foreground/15" />
      </div>
    );
  }
  if (kind === "reels") {
    return (
      <div className="flex items-center gap-3">
        {[0, 1, 2].map((frame) => (
          <span
            key={frame}
            style={{ animationDelay: `${frame * -1.1}s` }}
            className={`reel-rise flex h-28 w-16 items-end justify-center rounded-xl border border-border bg-card pb-2 sm:h-36 sm:w-20 ${frame === 1 ? "border-primary" : ""}`}
          >
            <Clapperboard
              className={`size-5 ${frame === 1 ? "text-brand-ink" : "text-muted-foreground"}`}
            />
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="w-full max-w-64 overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <AppWindow className="ms-auto size-3.5 text-muted-foreground" />
      </div>
      <div className="space-y-2.5 p-4">
        <span className="reel-grow block h-3 w-3/4 rounded-full bg-primary" />
        <span className="reel-grow block h-3 w-full rounded-full bg-foreground/15" />
        <span className="reel-grow block h-3 w-5/6 rounded-full bg-foreground/15" />
        <span className="reel-grow block h-3 w-1/2 rounded-full bg-foreground/15" />
      </div>
    </div>
  );
}

/**
 * Showreel player. Until a real video is set in SHOWREEL_VIDEO_SRC it plays an animated
 * montage; with a video set, the same play and sound buttons drive the video instead.
 */
export function Showreel() {
  const { t, language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(MONTAGE_SECONDS);
  const hasVideo = SHOWREEL_VIDEO_SRC !== null;
  const started = playing || elapsed > 0;

  // The montage starts by itself only for visitors who haven't asked for reduced motion.
  // A real video never starts by itself, so nothing is downloaded until it is played.
  useEffect(() => {
    if (!hasVideo) setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [hasVideo]);

  useEffect(() => {
    if (hasVideo || !playing) return;
    const id = window.setInterval(
      () => setElapsed((current) => (current + 1) % MONTAGE_SECONDS),
      1000,
    );
    return () => window.clearInterval(id);
  }, [hasVideo, playing]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video) {
      if (playing) video.pause();
      else void video.play();
    }
    setPlaying((value) => !value);
  };

  const sceneIndex = Math.min(SCENE_COUNT - 1, Math.floor(elapsed / SHOWREEL_SCENE_SECONDS));
  const scene = sceneIndex === 0 ? null : showreelScenes[sceneIndex - 1];
  const logo = logos[language];

  const poster = (
    <div className="flex flex-col items-center gap-5 text-center">
      <img
        src={logo.url}
        alt="Ashal Productions"
        width={866}
        height={768}
        loading="lazy"
        data-showreel-logo={language}
        className="h-auto w-40 max-w-[55%] rounded-xl object-contain sm:w-56"
      />
      <p className="eyebrow text-muted-foreground">{t("Automate. Create. Launch.")}</p>
    </div>
  );

  return (
    <section
      id="showreel"
      aria-label={t("Showreel")}
      className="border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-brand-ink">{t("Showreel")}</p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.02] font-bold sm:text-6xl">
            {t("A quick look at what I make.")}
          </h2>
        </Reveal>

        <Reveal className="mt-10 sm:mt-14">
          <div
            className="showreel overflow-hidden rounded-3xl border border-border bg-card shadow-glow"
            data-paused={!playing}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-surface sm:aspect-video">
              <div aria-hidden className="bg-grid absolute inset-0" />
              <div aria-hidden className="hero-glow absolute inset-0" />

              {hasVideo ? (
                <>
                  <video
                    ref={videoRef}
                    src={SHOWREEL_VIDEO_SRC ?? undefined}
                    muted={muted}
                    playsInline
                    preload="none"
                    onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
                    onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
                    onEnded={() => setPlaying(false)}
                    className="absolute inset-0 size-full object-cover"
                  />
                  {!started && (
                    <div className="absolute inset-0 flex items-center justify-center bg-surface">
                      {poster}
                    </div>
                  )}
                </>
              ) : (
                <div
                  key={sceneIndex}
                  className="reel-scene absolute inset-0 flex items-center justify-center p-6 sm:p-12"
                >
                  {scene ? (
                    <div className="grid w-full items-center gap-8 sm:grid-cols-2 sm:gap-12">
                      <div className="flex justify-center lg:scale-150">
                        <SceneArt kind={scene.kind} />
                      </div>
                      <div className="min-w-0 text-center sm:text-start">
                        <p className="eyebrow text-brand-ink">
                          0{sceneIndex} / 0{showreelScenes.length}
                        </p>
                        <p className="font-display mt-3 text-3xl leading-tight font-bold sm:text-5xl">
                          {t(scene.title)}
                        </p>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                          {t(scene.fact)}
                        </p>
                      </div>
                    </div>
                  ) : (
                    poster
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-border px-4 py-3 sm:px-6">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={t(playing ? "Pause showreel" : "Play showreel")}
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <button
                type="button"
                onClick={() => setMuted((value) => !value)}
                aria-label={t(muted ? "Turn sound on" : "Turn sound off")}
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
              <div
                role="progressbar"
                aria-label={t("Showreel")}
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(elapsed)}
                className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-secondary"
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${duration ? (elapsed / duration) * 100 : 0}%` }}
                />
              </div>
              <bdi dir="ltr" className="eyebrow shrink-0 text-muted-foreground">
                {clock(elapsed)} / {clock(duration)}
              </bdi>
            </div>
          </div>
          {!hasVideo && (
            <p className="mt-4 text-sm text-muted-foreground">
              {t("Animated preview. The full video showreel will be added here.")}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
