"use client";

import Link from "next/link";
import { useState } from "react";
import { HelpCircle, ChevronDown, Calendar } from "lucide-react";
import { TopNav, Footer, Crumbs } from "@/components/SiteChrome";
import { MONTHLY_RENT, SECURITY_DEPOSIT, SECURITY_DEPOSIT_MONTHS, AVAILABLE_DATE, LEASE_TERM_MONTHS } from "@/lib/appConfig";

const QAS = [
  {
    q: "When is the home available?",
    a: `Available ${AVAILABLE_DATE}. We can hold the home for up to 14 days after a signed lease and security deposit.`,
  },
  {
    q: "What is the lease term?",
    a: `${LEASE_TERM_MONTHS} months minimum. We're open to 18 or 24 month leases with a small monthly discount.`,
  },
  {
    q: "How much is the deposit?",
    a: `$${SECURITY_DEPOSIT.toLocaleString()} security deposit (${SECURITY_DEPOSIT_MONTHS} months' rent). First month's rent ($${MONTHLY_RENT.toLocaleString()}) is due at lease signing. No application fees.`,
  },
  { q: "Are pets allowed?", a: "No pets, sorry — this is a strict no-pet home." },
  {
    q: "Is smoking allowed?",
    a: "No — this is a strict no-smoking home, indoors and out.",
  },
  {
    q: "Who pays utilities?",
    a: "Tenant pays all utilities: electric (Snohomish PUD), gas (Puget Sound Energy), water/sewer/garbage (Silver Lake Water District), and internet (Xfinity ready).",
  },
  {
    q: "Is there parking?",
    a: "Yes — an attached 2-car garage with built-in storage, plus driveway space for up to 3 vehicles. The detached third garage and workshop are not part of the rental.",
  },
  {
    q: "Is the home furnished?",
    a: "Unfurnished. Refrigerator, gas range, dishwasher, microwave, washer and dryer are all included.",
  },
  {
    q: "What's included in the recent remodel?",
    a: "Brand-new roof (2025), all-new hard-solid hardwood floors throughout the main level, fully renovated kitchen (shaker cabinets, quartz, stainless appliances), all-new bathrooms (tile, vanities, fixtures), fresh paint, new windows and doors.",
  },
  {
    q: "Is there air conditioning?",
    a: "Yes — central A/C with forced-air heating. The home also has a whole-house standby generator.",
  },
  {
    q: "What's the application process?",
    a: "Tour the home, then submit an application — there are no application fees. We run credit and background checks. We typically approve within 48 hours. Income should be ~3× monthly rent.",
  },
  {
    q: "Are there HOA rules?",
    a: "Yes — the home is in a community with CCRs covering exterior changes, RV/trailer parking, and similar items. We're happy to share the full CCR document.",
  },
  {
    q: "Who handles maintenance?",
    a: "A local property manager handles maintenance with a 24-hour response time on weekdays. Major repairs are coordinated with the owner.",
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "FAQ" }]} />
      <main className="rf-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
        <div
          style={{
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <h1 className="rf-h2" style={{ fontSize: 28 }}>
              <HelpCircle size={24} /> Frequently asked questions
            </h1>
            <p className="rf-muted" style={{ marginTop: 4 }}>
              Don&apos;t see your question?{" "}
              <Link href="/tour" className="rf-link">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <Link href="/tour" className="rf-btn-primary">
            <Calendar size={15} /> Schedule tour
          </Link>
        </div>

        <div className="rf-faq">
          {QAS.map((qa, i) => (
            <div key={i} className={`rf-faq-item ${open === i ? "open" : ""}`}>
              <button className="rf-faq-q" onClick={() => setOpen(open === i ? null : i)}>
                <span>{qa.q}</span>
                <ChevronDown size={18} />
              </button>
              {open === i && <div className="rf-faq-a">{qa.a}</div>}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
