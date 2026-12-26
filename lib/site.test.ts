import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/lib/site";

describe("resolveSiteUrl", () => {
  it("prefers the configured address, without a trailing slash", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://example.com/",
        VERCEL_PROJECT_PRODUCTION_URL: "site.vercel.app",
      }),
    ).toBe("https://example.com");
  });
  it("falls back to the Vercel production address", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "site.vercel.app" })).toBe(
      "https://site.vercel.app",
    );
  });
  it("uses localhost when nothing is set", () => {
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
  });
});
