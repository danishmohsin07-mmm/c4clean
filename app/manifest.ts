import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "C4 Cleaning — Crystal Clear Cleaning Company",
    short_name: "C4 Cleaning",
    description: "Post-construction cleaning in Lahore and across Pakistan. 24/7.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
