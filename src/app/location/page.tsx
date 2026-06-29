import type { Metadata } from "next";
import LocationPage from "./location-client";

export const metadata: Metadata = {
  title: "Location & Schools — 3203 172nd St SE, Bothell",
  description: "Bothell neighborhood, schools, parks, and transit near our rental home.",
};

export default function Page() {
  return <LocationPage />;
}
