import { afterEach, describe, expect, it, vi } from "vitest";
import { siteUrl } from "./site-url";

afterEach(() => vi.unstubAllEnvs());

describe("siteUrl", () => {
  it("treats a blank variable as unset", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_URL", "under-abc.vercel.app");
    expect(siteUrl().href).toBe("https://under-abc.vercel.app/");
  });

  it("prefers the explicit site URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://playunder.io");
    vi.stubEnv("VERCEL_URL", "under-abc.vercel.app");
    expect(siteUrl().href).toBe("https://playunder.io/");
  });

  it("uses the production domain in production", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "playunder.io");
    vi.stubEnv("VERCEL_URL", "under-abc.vercel.app");
    expect(siteUrl().href).toBe("https://playunder.io/");
  });

  it("survives a malformed value", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not a url");
    vi.stubEnv("VERCEL_URL", "");
    expect(siteUrl().href).toBe("http://localhost:3000/");
  });
});
