import type { Metadata } from "next";
import VirtualTourPage from "./virtual-tour-client";

export const metadata: Metadata = {
  title: "3D Virtual Tour — 3203 172nd St SE, Bothell",
  description: "Explore our Bothell rental home in an interactive 3D walkthrough.",
};

export default function Page() {
  return <VirtualTourPage />;
}
