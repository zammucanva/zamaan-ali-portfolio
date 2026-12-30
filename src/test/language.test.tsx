import { describe, expect, it } from "vitest";
import { isLanguage, languageDirection } from "@/data/translations";
import { logos } from "@/components/site/Language";

describe("portfolio language rules", () => {
  it("supports exactly the four requested visitor languages", () => {
    expect(["en", "hi", "fa", "ar"].every(isLanguage)).toBe(true);
    expect(isLanguage("ur")).toBe(false);
    expect(isLanguage(null)).toBe(false);
  });
  it("mirrors Farsi and Arabic while English and Hindi stay left-to-right", () => {
    expect(languageDirection("fa")).toBe("rtl");
    expect(languageDirection("ar")).toBe("rtl");
    expect(languageDirection("en")).toBe("ltr");
    expect(languageDirection("hi")).toBe("ltr");
  });
  it("uses the corresponding uploaded original logo in each language", () => {
    expect(logos.en.original_filename).toBe("ashal-english-rectangle.webp");
    expect(logos.hi.original_filename).toBe("ashal-hindi-rectangle.webp");
    expect(logos.fa.original_filename).toBe("ashal-farsi-rectangle.webp");
    expect(logos.ar.original_filename).toBe("ashal-arabic-rectangle.webp");
    expect(new Set(Object.values(logos).map((logo) => logo.asset_id)).size).toBe(4);
  });
});
