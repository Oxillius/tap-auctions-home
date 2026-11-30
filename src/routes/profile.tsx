import { createFileRoute } from "@tanstack/react-router";
import { ProfileScreen } from "../components/app/ProfileScreen";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Tap Auctions" },
      { name: "description", content: "Your Tap Auctions points, stats and bid history." },
      { property: "og:title", content: "Profile — Tap Auctions" },
      { property: "og:description", content: "Your Tap Auctions points, stats and bid history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfileScreen,
});
