import { createFileRoute } from "@tanstack/react-router";
import { MyAuctionsScreen } from "../components/app/MyAuctionsScreen";

export const Route = createFileRoute("/my-auctions")({
  head: () => ({
    meta: [
      { title: "My Auctions — Tap Auctions" },
      { name: "description", content: "Track the auctions you've bid on and won on Tap Auctions." },
      { property: "og:title", content: "My Auctions — Tap Auctions" },
      { property: "og:description", content: "Track the auctions you've bid on and won on Tap Auctions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyAuctionsScreen,
});
