import type { Metadata } from "next";
import Link from "next/link";
import { TopNav, Footer } from "@/components/SiteChrome";
import { CONTACT_EMAIL, PROPERTY_ADDRESS, MONTHLY_RENT, AVAILABLE_DATE, SITE_URL } from "@/lib/appConfig";

export const metadata: Metadata = {
  title: "Terms of Use — Kamboj@3203",
  description: "Terms of use for the Kamboj@3203 rental listing site.",
  alternates: { canonical: `${SITE_URL}/terms` },
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <div>
      <TopNav />
      <main className="rf-container" style={{ maxWidth: 760, paddingTop: 48, paddingBottom: 80 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 8 }}>Terms of Use</h1>
        <p style={{ color: "var(--rf-muted)", marginBottom: 32 }}>
          Last updated: June 2026
        </p>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>Listing Information</h2>
          <p className="rf-body">
            This website is a private rental listing for {PROPERTY_ADDRESS}. All information
            provided — including rent (${MONTHLY_RENT.toLocaleString()}/month), availability (
            {AVAILABLE_DATE}), photos, floor plans, and descriptions — is provided in good faith
            and is believed to be accurate at the time of publication. Details are subject to
            change without notice.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>No Binding Agreement</h2>
          <p className="rf-body">
            Submitting a tour request, message, or rental application through this website does
            not constitute a lease agreement, reservation, or binding commitment of any kind. A
            tenancy is only established upon execution of a written lease agreement signed by both
            parties.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>Fair Housing</h2>
          <p className="rf-body">
            We are an equal housing opportunity provider. We do not discriminate on the basis of
            race, color, national origin, religion, sex, familial status, disability, or any other
            class protected under applicable federal, state, or local fair housing laws.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            Intellectual Property
          </h2>
          <p className="rf-body">
            All photos, videos, floor plans, and written content on this site are the property of
            the owner and may not be reproduced, distributed, or used without written permission.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            Limitation of Liability
          </h2>
          <p className="rf-body">
            This site is provided &ldquo;as is&rdquo; without warranties of any kind. The owner
            is not liable for any errors, omissions, or inaccuracies in the listing information,
            or for any actions taken in reliance upon it.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>Contact</h2>
          <p className="rf-body">
            Questions about these terms may be directed to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </section>

        <p style={{ marginTop: 40 }}>
          <Link href="/" style={{ color: "var(--rf-accent)" }}>
            ← Back to listing
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  );
}
