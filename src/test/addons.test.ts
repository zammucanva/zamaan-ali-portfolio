import { describe, expect, it } from "vitest";

import {
  caseStudies,
  faqs,
  PACKAGE_PRICE,
  packages,
  proofFacts,
  showreelScenes,
  testimonials,
  whatsappUrlWithMessage,
} from "@/data/portfolio";
import { detectLanguage, translate, translationRows } from "@/data/translations";

describe("first-visit language", () => {
  it("follows the browser language for the four supported languages", () => {
    expect(detectLanguage(["hi-IN", "en"])).toBe("hi");
    expect(detectLanguage(["fa-IR"])).toBe("fa");
    expect(detectLanguage(["ar"])).toBe("ar");
    expect(detectLanguage(["en-GB"])).toBe("en");
  });
  it("falls back to English for any other language", () => {
    expect(detectLanguage(["de-DE", "fr"])).toBe("en");
    expect(detectLanguage([])).toBe("en");
  });
});

describe("packages", () => {
  it("shows the price only as a custom WhatsApp quote", () => {
    expect(PACKAGE_PRICE).toBe("Custom quote on WhatsApp");
    expect(packages.map((item) => item.name)).toEqual([
      "AI Automation",
      "Website & App",
      "Content & Animation",
    ]);
  });
  it("opens WhatsApp on the right number with a message naming the package", () => {
    for (const item of packages) {
      const url = new URL(whatsappUrlWithMessage(item.message));
      expect(url.origin + url.pathname).toBe("https://wa.me/917738468168");
      expect(url.searchParams.get("text")).toContain(item.name);
    }
  });
});

describe("proof", () => {
  it("publishes no client quotes and only the three real facts", () => {
    expect(testimonials).toEqual([]);
    expect(proofFacts.map((fact) => fact.value)).toEqual(["105 / 110", "58", "18"]);
  });
});

describe("translations", () => {
  it("has no duplicate source rows", () => {
    const keys = translationRows.map((row) => row[0]);
    expect(keys.length).toBe(new Set(keys).size);
  });
  it("translates every new add-on string into Hindi, Farsi and Arabic", () => {
    const strings = [
      PACKAGE_PRICE,
      ...showreelScenes.flatMap((s) => [s.title, s.fact]),
      ...proofFacts.flatMap((f) => [f.label]),
      ...packages.flatMap((p) => [p.name, p.timeline, p.message, ...p.included]),
      ...faqs.flatMap((f) => [f.question, f.answer]),
      ...caseStudies.flatMap((c) => [c.need, c.built, c.result, c.status, c.title]),
    ];
    for (const text of strings) {
      for (const language of ["hi", "fa", "ar"] as const) {
        expect(translate(text, language), `${language}: ${text}`).not.toBe(text);
      }
    }
  });
});
