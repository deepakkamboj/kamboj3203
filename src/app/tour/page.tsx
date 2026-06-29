import type { Metadata } from "next";
import { Suspense } from "react";
import ContactPageClient from "./tour-client";

export const metadata: Metadata = {
  title: "Contact, Tour & Apply — Kamboj@3203, Bothell WA",
  description:
    "Schedule a tour, apply to rent, or send a message about the home at 3203 172nd St SE, Bothell.",
};

export default function TourPage() {
  return (
    <Suspense>
      <ContactPageClient />
    </Suspense>
  );
}
