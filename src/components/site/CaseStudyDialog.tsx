import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { useRef } from "react";

import { useLanguage } from "@/components/site/Language";
import { type CaseStudy } from "@/data/portfolio";

/** Detail view for one Selected Work card. Escape, the X and "Back to work" all close it. */
export function CaseStudyDialog({
  item,
  onClose,
}: {
  item: CaseStudy | null;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  // The card that opened the view gets the focus back when it closes.
  const opener = useRef<HTMLElement | null>(null);
  const parts = item
    ? [
        { label: "The need", text: item.need },
        { label: "What was built", text: item.built },
        { label: "Result and status", text: item.result },
      ]
    : [];

  return (
    <Dialog.Root open={item !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-testid="case-study"
          onOpenAutoFocus={() => {
            opener.current =
              document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-glow outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-9"
        >
          {item && (
            <>
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow pt-2 text-brand-ink">
                  {t("Case study")} — {t(item.category)}
                </p>
                <Dialog.Close
                  aria-label={t("Close")}
                  className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  <X className="size-4" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="mt-5 text-sm text-muted-foreground">
                {t(item.client)}
                {item.own ? ` · ${t(item.own)}` : ""}
              </Dialog.Description>
              <Dialog.Title className="font-display mt-1 text-3xl leading-tight font-bold sm:text-4xl">
                {t(item.title)}
              </Dialog.Title>

              {item.logo && (
                <div className="mt-6 flex items-center gap-4">
                  <img src={item.logo} alt={t(item.client)} className="size-20 rounded-full border border-border object-cover" />
                  <div>
                    <p className="font-display text-xl font-semibold">{t(item.client)}</p>
                    <p className="text-sm text-muted-foreground">@bibifizza.sa.foundation · Kesar Baug Hall, Dongri, Mumbai</p>
                    {item.links && (
                      <p className="mt-2 flex gap-4 text-sm font-medium">
                        {item.links.map((link) => (
                          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-brand-ink underline-offset-4 hover:underline">
                            {link.label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </div>
              )}
              {item.people && (
                <div className="mt-6">
                  <p className="eyebrow text-muted-foreground">{t("People")}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.people.map((person) => (
                      <li key={person.name} className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground">
                        {person.name} · {t(person.role)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <dl className="mt-7">
                {parts.map((part) => (
                  <div key={part.label} className="border-t border-border py-5">
                    <dt className="eyebrow text-muted-foreground">{t(part.label)}</dt>
                    <dd className="mt-2 text-base leading-relaxed">{t(part.text)}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium">
                  <span className="size-1.5 shrink-0 rounded-full bg-primary" />
                  {t(item.status)}
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Dialog.Close className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden">
                  <ArrowLeft className="size-4 rtl:-scale-x-100" />
                  {t("Back to work")}
                </Dialog.Close>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    {t("Visit almonji.net")}
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                )}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
