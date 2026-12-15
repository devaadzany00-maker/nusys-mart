import { describe, expect, it } from "vitest";
import { PRODUCTS_CATALOG, STORE_PHONE_DISPLAY } from "../productsCatalog";
import { BUYER_GUIDE_SECTIONS, STORE_FAQS } from "../storeGuides";

const FORBIDDEN_JARGON_AND_SLOP = [
  /\brpc\b/i,
  /\brls\b/i,
  /\bjsonb\b/i,
  /\bjwt\b/i,
  /\blocalstorage\b/i,
  /\bendpoint\b/i,
  /\bmiddleware\b/i,
  /\bwebhook\b/i,
  /\bapi\s*key\b/i,
  /\brevolusioner\b/i,
  /\bgame-changer\b/i,
  /\bsupercharge\b/i,
  /\bunleash\b/i,
  /\bnext-gen\b/i,
];

describe("Audit Copywriting Anti-Slop & Panduan Non-IT Nusys Mart", () => {
  it("mencantumkan nomor WhatsApp resmi +62 881-0123-69234 di panduan dan FAQ", () => {
    const allGuideText = [
      ...BUYER_GUIDE_SECTIONS.flatMap((s) => [s.title, s.summary, ...s.steps]),
      ...STORE_FAQS.flatMap((f) => [f.q, f.a]),
    ].join("\n");

    expect(allGuideText).toContain(STORE_PHONE_DISPLAY);
  });

  it("bebas em-dash, bebas jargon IT rumit, dan bebas klise AI di seluruh panduan, FAQ, dan katalog", () => {
    const combined = [
      ...BUYER_GUIDE_SECTIONS.flatMap((s) => [s.title, s.summary, ...s.steps]),
      ...STORE_FAQS.flatMap((f) => [f.q, f.a]),
      ...PRODUCTS_CATALOG.flatMap((p) => [
        p.name,
        p.tagline,
        p.description,
        ...p.highlights,
      ]),
    ].join("\n");

    expect(combined).not.toContain("—");
    for (const rx of FORBIDDEN_JARGON_AND_SLOP) {
      expect(combined).not.toMatch(rx);
    }
  });
});
