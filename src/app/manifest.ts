import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "International Medical Center",
    short_name: "ICM",
    description: "Specialist clinics and an on-site laboratory in Dar es Salaam — An American Healthcare Institution.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1b2550",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
