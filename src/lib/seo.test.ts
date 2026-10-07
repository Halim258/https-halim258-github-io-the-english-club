import { describe, expect, it } from "vitest";
import { getPageSeo, PUBLIC_PAGE_SEO, SITE_URL } from "./seo";
import sitemap from "../../public/sitemap.xml?raw";
import homepage from "../../index.html?raw";
import menu from "../../menu.html?raw";

describe("public-page search metadata", () => {
  it("uses distinct self-referencing titles and canonical URLs", () => {
    expect(new Set(Object.values(PUBLIC_PAGE_SEO).map(page => page.title)).size).toBe(Object.keys(PUBLIC_PAGE_SEO).length);
    for (const path of Object.keys(PUBLIC_PAGE_SEO)) {
      expect(getPageSeo(path).indexable).toBe(true);
      expect(getPageSeo(path).canonical).toBe(`${SITE_URL}${path}`);
    }
    expect(getPageSeo("/contact/").canonical).toBe(`${SITE_URL}/contact`);
  });

  it("does not index student records, receipts, gated lessons or unknown routes", () => {
    for (const path of ["/student-portal", "/admin", "/r/private-token", "/courses/a1", "/login", "/not-found"]) {
      expect(getPageSeo(path).indexable).toBe(false);
    }
  });

  it("lists exactly the public-page registry in the sitemap", () => {
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);
    expect(urls.sort()).toEqual(Object.keys(PUBLIC_PAGE_SEO).map(path => `${SITE_URL}${path}`).sort());
  });

  it("avoids duplicate homepage canonicals and preserves the menu crawler shell", () => {
    expect(homepage).not.toContain('rel="canonical"');
    expect(homepage).not.toContain("Expires=");
    expect(menu).toContain(`data-rh="true" rel="canonical" href="${SITE_URL}/menu"`);
    expect(menu).toContain('src="/src/main.tsx"');
  });
});