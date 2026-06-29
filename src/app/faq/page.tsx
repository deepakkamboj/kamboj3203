import type { Metadata } from "next";
import FaqPage from "./faq-client";

export const metadata: Metadata = {
  title: "FAQ — 3203 172nd St SE, Bothell Rental",
  description: "Frequently asked questions about renting our Bothell home.",
};

export default function Page() {
  return <FaqPage />;
}
