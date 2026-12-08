// app/manifest.ts
//
// FIXES:
//  • Removed screenshots → /screenshot.png does not exist in public/.
//  • logo.png was declared as both 192x192 and 512x512. One file cannot be
//    both; browsers reject mismatched sizes. Generate real icon-192.png and
//    icon-512.png (see PUBLIC-ASSETS.md).
//  • NOTE: your layout declared `manifest: "/site.webmanifest"` but this file
//    generates "/manifest.webmanifest" — that link was broken. The corrected
//    layout drops the manual declaration; Next.js links this automatically.

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "mybusinessdeals | Compare Business Utilities",
    short_name: "mybusinessdeals",
    description:
      "Compare business energy, insurance, waste and broadband from 30+ UK suppliers.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F5F5F2",
    theme_color: "#0057C2",
    icons: [
      { src: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-512-maskable.png?v=2",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["business", "utilities"],
    shortcuts: [
      {
        name: "Business energy quote",
        url: "/energy",
        description: "Compare business gas and electricity",
      },
      {
        name: "Business insurance quote",
        url: "/insurance",
        description: "Compare business insurance cover",
      },
    ],
  };
}