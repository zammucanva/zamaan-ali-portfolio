import { Download } from "lucide-react";
import { useState } from "react";

import { logos, useLanguage } from "@/components/site/Language";
import { caseStudies, services, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/data/portfolio";
import { languageDirection } from "@/data/translations";

/** Builds the one-page profile PDF in the visitor's browser, in the current language. */
export function ProfileDownloadButton() {
  const { t, language } = useLanguage();
  const [state, setState] = useState<"idle" | "working" | "failed">("idle");

  const download = async () => {
    if (state === "working") return;
    setState("working");
    try {
      const { buildProfilePdf, deliverFile } = await import("@/lib/profile-pdf");
      const blob = await buildProfilePdf({
        dir: languageDirection(language),
        logoUrl: logos[language].url,
        name: "Zamaan Ali",
        studio: `Ashal Productions, ${t("Mumbai")}`,
        label: t("Profile"),
        summary: t(
          "I build AI automations, websites, apps, 2D animation and content systems that help brands grow — from idea to launch.",
        ),
        servicesHeading: t("Services"),
        services: services.map((service) => ({
          title: t(service.title),
          items: service.items.map(t),
        })),
        workHeading: t("Selected Work"),
        work: caseStudies.map((item) => ({
          client: t(item.client),
          title: t(item.title),
          status: t(item.status),
        })),
        contactHeading: t("Contact"),
        contactNote: t("Message me on WhatsApp and tell me what you have in mind."),
        whatsappDisplay: WHATSAPP_DISPLAY,
        whatsappUrl: WHATSAPP_URL,
      });
      await deliverFile(blob, "Zamaan-Ali-Ashal-Productions-Profile.pdf");
      setState("idle");
    } catch {
      setState("failed");
    }
  };

  return (
    <span className="inline-flex flex-col gap-2">
      <button
        type="button"
        onClick={download}
        aria-busy={state === "working"}
        className="inline-flex h-14 cursor-pointer items-center gap-2 rounded-full border border-border px-7 text-base font-medium text-foreground transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        <Download className="size-5" />
        {t(state === "working" ? "Preparing profile…" : "Download profile")}
      </button>
      {state === "failed" && (
        <span role="alert" className="text-sm text-brand-ink">
          {t("The profile could not be created. Please try again.")}
        </span>
      )}
    </span>
  );
}
