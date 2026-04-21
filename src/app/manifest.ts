import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cricket Session Tracker",
    short_name: "CricketTracker",
    description: "Live cricket practice scoring for batting, bowling, and conduct.",
    start_url: "/",
    display: "standalone",
    background_color: "#06140e",
    theme_color: "#06140e",
    orientation: "portrait",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
