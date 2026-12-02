import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Oloyede Micheal — Product Designer & AI Product Engineer",
    short_name: "Oloyede Micheal",
    description:
      "Product Designer and AI Product Engineer turning complex problems into simple, meaningful and functional digital experiences.",
    start_url: "/",
    display: "standalone",
    background_color: "#f1efe9",
    theme_color: "#f1efe9",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
