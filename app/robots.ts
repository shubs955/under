import type { MetadataRoute } from "next";

// Only production is indexable; previews and staging stay out of search.
export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.VERCEL_ENV === "production";
  return indexable
    ? { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }] }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
