import { ArrowUpRight, MessageCircle } from "lucide-react";

import { useLanguage } from "@/components/site/Language";
import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Sections";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  faqs,
  PACKAGE_PRICE,
  packages,
  proofFacts,
  testimonials,
  WHATSAPP_URL,
  whatsappUrlWithMessage,
} from "@/data/portfolio";

export function Proof() {
  const { t } = useLanguage();
  return (
    <Section
      id="proof"
      number="04"
      label="Proof"
      title="Proof, not promises."
      className="bg-primary text-primary-foreground [&_.text-muted-foreground]:text-primary-foreground/80 [&_.text-brand-ink]:text-primary-foreground [&_.border-border]:border-primary-foreground/30"
    >
      <p className="-mt-6 mb-8 max-w-2xl text-muted-foreground sm:-mt-8">
        {t(
          "No client quotes are published here yet, so this section shows only facts from real work.",
        )}
      </p>
      <ul className="grid gap-4 md:grid-cols-3">
        {proofFacts.map((fact, i) => (
          <li key={fact.label}>
            <Reveal delay={i * 80} className="h-full">
              <div className="flex h-full flex-col rounded-sm border border-primary-foreground/30 bg-transparent p-7 sm:p-8">
                <p className="font-display text-6xl leading-none font-bold text-brand-ink sm:text-7xl">
                  <bdi dir="ltr">{fact.value}</bdi>
                </p>
                <p className="mt-5 flex-1 text-lg leading-snug font-medium">{t(fact.label)}</p>
                <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                  {t(fact.source)}
                  {"href" in fact && (
                    <>
                      {", "}
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-ink underline-offset-4 hover:underline"
                      >
                        {fact.linkLabel}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Real client quotes appear here as soon as they are added to the testimonials list. */}
      {testimonials.length > 0 ? (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.quote} className="rounded-sm border border-primary-foreground/30 bg-transparent p-7 sm:p-8">
              <blockquote className="text-lg leading-relaxed">{t(item.quote)}</blockquote>
              <p className="mt-5 text-sm font-medium">
                {item.name}
                {item.role && <span className="text-muted-foreground">, {t(item.role)}</span>}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 text-sm text-muted-foreground">
          {t("Client testimonials will be added here as clients share them.")}
        </p>
      )}
    </Section>
  );
}

export function Packages() {
  const { t } = useLanguage();
  return (
    <Section id="packages" number="06" label="Packages" title="Three ways to work together.">
      <div className="grid gap-4 lg:grid-cols-3">
        {packages.map((item, i) => (
          <Reveal key={item.name} delay={i * 80} className="h-full">
            <article className="flex h-full flex-col rounded-sm border border-primary-foreground/30 bg-transparent p-7 transition-colors duration-300 hover:border-primary sm:p-8">
              <p className="eyebrow text-brand-ink">0{i + 1}</p>
              <h3 className="font-display mt-3 text-3xl leading-tight font-bold">{t(item.name)}</h3>

              <p className="eyebrow mt-7 text-muted-foreground">{t("Included")}</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                {item.included.map((entry) => (
                  <li key={entry} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    <span>{t(entry)}</span>
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-7 text-muted-foreground">{t("Typical timeline")}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {t(item.timeline)}
              </p>

              <div className="mt-7 border-t border-border pt-5">
                <p className="eyebrow text-muted-foreground">{t("Price")}</p>
                <p className="font-display mt-2 text-xl font-semibold" data-package-price>
                  {t(PACKAGE_PRICE)}
                </p>
              </div>
              <a
                href={whatsappUrlWithMessage(t(item.message))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("Get a quote on WhatsApp")}, ${t(item.name)}`}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4 shrink-0" />
                {t("Get a quote on WhatsApp")}
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Faq() {
  const { t } = useLanguage();
  return (
    <Section
      id="faq"
      number="08"
      label="FAQ"
      title="Questions, answered honestly."
      className="bg-primary text-primary-foreground [&_.text-muted-foreground]:text-primary-foreground/80 [&_.text-brand-ink]:text-primary-foreground [&_.border-border]:border-primary-foreground/30"
    >
      <Reveal>
        <Accordion type="single" collapsible className="max-w-3xl border-t border-border">
          {faqs.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="font-display gap-4 py-5 text-start text-lg font-semibold hover:no-underline sm:text-xl">
                {t(item.question)}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {t(item.answer)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-ink underline-offset-4 hover:underline"
        >
          {t("Chat on WhatsApp")}
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </a>
      </Reveal>
    </Section>
  );
}
