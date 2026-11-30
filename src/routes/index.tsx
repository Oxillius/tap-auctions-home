import { createFileRoute } from "@tanstack/react-router";
import { HomeScreen } from "../components/home/HomeScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tap Auctions — Live gift card penny auctions" },
      { name: "description", content: "Bid on gift cards in live penny auctions with Tap Auctions." },
      { property: "og:title", content: "Tap Auctions — Live gift card penny auctions" },
      { property: "og:description", content: "Bid on gift cards in live penny auctions with Tap Auctions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomeScreen,
});
