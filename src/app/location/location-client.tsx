"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  GraduationCap,
  Coffee,
  Bus,
  ShoppingBag,
  Trees,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { TopNav, Footer, Crumbs } from "@/components/SiteChrome";

type Place = { name: string; addr: string; dist: string; rating?: string; level?: string };
const SCHOOLS: Place[] = [
  {
    name: "Shelton View Elementary",
    addr: "17203 15th Ave SE, Bothell",
    dist: "0.6 mi",
    rating: "8/10",
    level: "PreK–5 · Northshore SD",
  },
  {
    name: "Canyon Park Middle School",
    addr: "23723 25th Ave SE, Bothell",
    dist: "1.4 mi",
    rating: "7/10",
    level: "6–8 · Northshore SD",
  },
  {
    name: "Bothell High School",
    addr: "9130 NE 180th St, Bothell",
    dist: "2.5 mi",
    rating: "8/10",
    level: "9–12 · Northshore SD",
  },
];
const PARKS: Place[] = [
  { name: "Blyth Park", addr: "Bothell Way NE, Bothell", dist: "1.2 mi" },
  { name: "Silver Creek Park", addr: "172nd St SE, Bothell", dist: "0.5 mi" },
  { name: "North Creek Park", addr: "1011 183rd St SE, Bothell", dist: "2.8 mi" },
];
const SHOPS: Place[] = [
  { name: "Canyon Park Shopping Center", addr: "Canyon Park, Bothell", dist: "1.5 mi" },
  { name: "Bothell Landing", addr: "Downtown Bothell shops & dining", dist: "1.2 mi" },
  { name: "Alderwood Mall", addr: "Lynnwood", dist: "6.5 mi" },
];
const TRANSIT: Place[] = [
  { name: "Community Transit Route 105", addr: "Bus stop on 172nd St SE", dist: "0.3 mi" },
  { name: "Bothell Park & Ride", addr: "Sound Transit express to Seattle", dist: "2.1 mi" },
  { name: "Ash Way Park & Ride", addr: "Sound Transit express to Seattle", dist: "4.0 mi" },
];

const TABS = [
  { key: "schools", label: "Schools", icon: <GraduationCap size={14} />, items: SCHOOLS },
  { key: "parks", label: "Parks", icon: <Trees size={14} />, items: PARKS },
  { key: "shops", label: "Shops & dining", icon: <ShoppingBag size={14} />, items: SHOPS },
  { key: "transit", label: "Transit", icon: <Bus size={14} />, items: TRANSIT },
];

export default function LocationPage() {
  const [active, setActive] = useState("schools");
  const items = TABS.find((t) => t.key === active)!.items;

  const mapQuery =
    active === "schools"
      ? "schools+near+3203+172nd+St+SE+Bothell+WA"
      : active === "parks"
        ? "parks+near+Bothell+WA+98012"
        : active === "shops"
          ? "shopping+near+Bothell+WA+98012"
          : "bus+stops+near+Bothell+WA+98012";

  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "Location" }]} />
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
              <MapPin size={24} /> Location & schools
            </h1>
            <p className="rf-muted" style={{ marginTop: 4 }}>
              3203 172nd St SE, Bothell, WA 98012
            </p>
          </div>
          <Link href="/tour" className="rf-btn-primary">
            <Calendar size={15} /> Schedule tour
          </Link>
        </div>

        <div className="rf-tabs" style={{ marginBottom: 14 }}>
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`rf-pill ${active === t.key ? "active" : ""}`}
              onClick={() => setActive(t.key)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        <div className="rf-location-grid">
          <div className="rf-map-placeholder rf-map-tall">
            <iframe
              key={active}
              title={`Map of ${active}`}
              src={`https://maps.google.com/maps?q=${mapQuery}&t=m&z=13&output=embed`}
              width="100%"
              height="600"
              style={{ border: 0, display: "block" }}
              loading="lazy"
            />
          </div>
          <div className="rf-place-list">
            {items.map((p, i) => (
              <div key={i} className="rf-place-card">
                <div className="rf-place-num">{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div className="rf-place-name">{p.name}</div>
                  <div className="rf-muted rf-small">{p.addr}</div>
                  {p.level && (
                    <div className="rf-muted rf-small" style={{ marginTop: 2 }}>
                      {p.level}
                    </div>
                  )}
                  <div style={{ display: "flex", gap: 12, marginTop: 8, alignItems: "center" }}>
                    {p.rating && <span className="rf-school-rating-inline">{p.rating}</span>}
                    <span className="rf-muted rf-small">{p.dist}</span>
                    <a
                      href={`https://www.google.com/maps/search/${encodeURIComponent(p.name + " " + p.addr)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rf-link"
                    >
                      <ExternalLink size={12} /> Open in Maps
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section className="rf-section" style={{ marginTop: 32 }}>
          <h2 className="rf-h2">
            <Coffee size={20} /> About the neighborhood
          </h2>
          <p className="rf-body">
            This home sits in a quiet neighborhood in Bothell, WA — close to parks, great schools
            (Northshore SD), and everyday conveniences. Commuters enjoy easy access to I-405 and
            SR-522, with Park &amp; Ride options nearby for express service to Seattle and Bellevue.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
