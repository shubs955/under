import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Under",
    short_name: "Under",
    description: "A daily guessing game. Get as close as you can without going over.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#10131a",
    theme_color: "#10131a",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
