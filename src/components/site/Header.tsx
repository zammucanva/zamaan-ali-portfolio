import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BrandLogo, useLanguage } from "@/components/site/Language";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isLanguage, languageOptions, languageDirection } from "@/data/translations";
import { navLinks, WHATSAPP_URL } from "@/data/portfolio";

function ThemeToggle() {
  const { t } = useLanguage();
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be unavailable; the toggle still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(dark ? "Switch to light theme" : "Switch to dark theme")}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3 text-foreground">
          <BrandLogo />
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="font-display block truncate text-base font-semibold">Zamaan Ali</span>
            <span className="eyebrow block truncate text-[0.6rem] text-muted-foreground">
              Ashal Productions
            </span>
          </span>
        </a>

        <nav aria-label={t("Main")} className="hidden items-center gap-4 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Select
            value={language}
            onValueChange={(value) => {
              if (isLanguage(value)) setLanguage(value);
            }}
            dir={languageDirection(language)}
          >
            <SelectTrigger
              aria-label={t("Website language")}
              className="h-10 w-[112px] rounded-full bg-background"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languageOptions.map((option) => (
                <SelectItem value={option.value} key={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ThemeToggle />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            {t("Work with me")}
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={t(open ? "Close menu" : "Open menu")}
            aria-expanded={open}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border xl:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={t("Mobile")} className="border-t border-border bg-background xl:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display border-b border-border py-3 text-xl last:border-b-0"
              >
                {t(link.label)}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground md:hidden"
            >
              {t("Work with me")}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
