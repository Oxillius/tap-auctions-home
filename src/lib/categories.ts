import {
  Gamepad2,
  Gift,
  Headphones,
  House,
  Layers,
  LayoutGrid,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const CATEGORIES = [
  "All",
  "Gift Cards",
  "Electronics",
  "Gaming",
  "Home & Kitchen",
  "Tools",
  "Bids",
] as const;

export type Category = (typeof CATEGORIES)[number];

/** Categories shown as chips in the Browse header; the rest live under "More". */
export const MAIN: readonly Category[] = ["All", "Gift Cards", "Electronics", "Gaming"];
export const MORE: readonly Category[] = ["Home & Kitchen", "Tools", "Bids"];

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  All: LayoutGrid,
  "Gift Cards": Gift,
  Electronics: Headphones,
  Gaming: Gamepad2,
  "Home & Kitchen": House,
  Tools: Wrench,
  Bids: Layers,
};
