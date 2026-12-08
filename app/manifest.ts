import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.role}`,
    short_name: "Eren Uçan",
    description: site.description,
    start_url: ".",
    scope: ".",
    display: "standalone",
    background_color: "#f1ede2",
    theme_color: "#f1ede2",
    lang: "tr",
    icons: [
      {
        src: "./icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "./icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
