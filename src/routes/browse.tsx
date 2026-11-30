import { createFileRoute } from "@tanstack/react-router";
import { BrowseScreen } from "../components/app/BrowseScreen";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Browse — Tap Auctions" },
      { name: "description", content: "Browse gift card auctions by category on Tap Auctions." },
      { property: "og:title", content: "Browse — Tap Auctions" },
      { property: "og:description", content: "Browse gift card auctions by category on Tap Auctions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BrowseScreen,
});
