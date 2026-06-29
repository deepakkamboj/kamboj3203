import type { Metadata } from "next";
import GalleryPage from "./gallery-client";

export const metadata: Metadata = {
  title: "Photo Gallery — 3203 172nd St SE, Bothell",
  description: "Browse photos of our 4 bed Bothell rental home.",
};

export default function Page() {
  return <GalleryPage />;
}
