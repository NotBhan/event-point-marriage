import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Event Point Ranchi | Wedding Mandaps, Stage Designs & Event Equipment",
    short_name: "Event Point Ranchi",
    description: "Wedding mandap, stage design, furniture and event equipment planning in Ranchi.",
    start_url: "/",
    display: "standalone",
    background_color: "#18051E",
    theme_color: "#7E121D",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
