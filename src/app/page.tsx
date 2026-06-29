import type { Metadata } from "next";
import HomePage from "./_home";

export const metadata: Metadata = {
  title: "3203 172nd St SE, Bothell, WA 98012 — For Rent",
  description:
    "4 bed, 2.5 bath single-family rental in Bothell, WA. Available July 1, 2026.",
};

export default function Page() {
  return <HomePage />;
}
