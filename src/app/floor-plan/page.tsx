import type { Metadata } from "next";
import FloorPlanPage from "./floor-plan-client";

export const metadata: Metadata = {
  title: "Floor Plans — 3203 172nd St SE, Bothell",
  description: "View the floor plan layouts for our 4 bed Bothell rental.",
};

export default function Page() {
  return <FloorPlanPage />;
}
