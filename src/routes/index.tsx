import { createFileRoute } from "@tanstack/react-router";

import { LanguageProvider } from "@/components/site/Language";
import englishLogo from "@/assets/ashal-english.png.asset.json";
import { Header } from "@/components/site/Header";
import { Faq, Packages, Proof } from "@/components/site/Extras";
import { Hero } from "@/components/site/Hero";
import { Showreel } from "@/components/site/Showreel";
import { About, Contact, Footer, Process, Services, Sites, VisualGallery, Work } from "@/components/site/Sections";

const title = "Zamaan Ali — AI Automations, Apps, Animation";
const description =
  "Zamaan Ali of Ashal Productions, Mumbai, builds AI automations, websites, apps, 2D animation and content systems that help brands grow — from idea to launch.";

// Use the supplied English brand logo for the default social share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ashal Productions" },
      {
        property: "og:image",
        content: `${import.meta.env["VITE_SITE_URL"] ?? ""}${englishLogo.url}`,
      },
      { property: "og:image:alt", content: "Ashal Productions" },
      {
        name: "twitter:image",
        content: `${import.meta.env["VITE_SITE_URL"] ?? ""}${englishLogo.url}`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Showreel />
          <Services />
          <VisualGallery />
          <About />
          <Work />
          <Proof />
          <Sites />
          <Packages />
          <Process />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
