import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "つきの。法律",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#3a2417",
    theme_color: "#3a2417",
    lang: "ja",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
