import type { Metadata } from "next";
import Link from "next/link";
import { TopNav, Footer } from "@/components/SiteChrome";
import { CONTACT_EMAIL, PROPERTY_ADDRESS, SITE_URL } from "@/lib/appConfig";

export const metadata: Metadata = {
  title: "Privacy Policy — Kamboj@3203",
  description: "Privacy policy for the Kamboj@3203 rental listing site.",
  alternates: { canonical: `${SITE_URL}/privacy` },
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <div>
      <TopNav />
      <main className="rf-container" style={{ maxWidth: 760, paddingTop: 48, paddingBottom: 80 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ color: "var(--rf-muted)", marginBottom: 32 }}>
          Last updated: June 2026
        </p>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>Overview</h2>
          <p className="rf-body">
            This website (&ldquo;Kamboj@3203&rdquo;) is a private rental listing for{" "}
            {PROPERTY_ADDRESS}. We collect only the information you voluntarily provide when
            contacting us about the rental. We do not sell, share, or use your information for any
            purpose other than responding to your inquiry.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            Information We Collect
          </h2>
          <p className="rf-body">
            When you submit a tour request, message, or rental application, we collect the
            information you enter in the form: your name, email address, phone number, and any
            message or application details you provide. This information is transmitted by email
            directly to the property owner and is not stored in any database on this website.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            How We Use Your Information
          </h2>
          <p className="rf-body">
            Your information is used solely to respond to your inquiry about the rental property.
            We will not add you to any mailing list, share your information with third parties, or
            contact you for any purpose unrelated to the rental.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>
            Cookies &amp; Tracking
          </h2>
          <p className="rf-body">
            This site does not use cookies, analytics trackers, or any third-party tracking
            scripts. No personal data is collected through site visits.
          </p>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: 8 }}>Contact</h2>
          <p className="rf-body">
            If you have any questions about this privacy policy, please email us at{" "}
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
