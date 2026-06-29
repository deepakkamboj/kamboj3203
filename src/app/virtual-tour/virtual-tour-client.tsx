"use client";

import Link from "next/link";
import { useState } from "react";
import { Box, Maximize2, Minimize2, Calendar, Video } from "lucide-react";
import { TopNav, Footer, Crumbs } from "@/components/SiteChrome";

const TOUR_URL =
  "https://www.zillow.com/view-imx/c4deb305-12f8-41c2-85b8-eb840d4dc26a?setAttribution=mls&wl=true&initialViewType=pano&utm_source=dashboard";

export default function VirtualTourPage() {
  const [full, setFull] = useState(false);

  if (full) {
    return (
      <div className="rf-fullscreen-tour">
        <button className="rf-fs-exit" onClick={() => setFull(false)}>
          <Minimize2 size={16} /> Exit full screen
        </button>
        <iframe
          src={TOUR_URL}
          title="3D virtual tour"
          allow="fullscreen; xr-spatial-tracking"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "3D virtual tour" }]} />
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
              <Box size={24} /> 3D virtual tour
            </h1>
            <p className="rf-muted" style={{ marginTop: 4 }}>
              Walk through the home from anywhere. Click and drag to look around; click arrows to
              move between rooms.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="rf-btn-outline" onClick={() => setFull(true)}>
              <Maximize2 size={15} /> Full screen
            </button>
            <Link href="/video" className="rf-btn-outline">
              <Video size={15} /> Video tour
            </Link>
            <Link href="/tour" className="rf-btn-primary">
              <Calendar size={15} /> Schedule tour
            </Link>
          </div>
        </div>

        <div className="rf-tour-frame">
          <iframe
            src={TOUR_URL}
            title="3D virtual tour"
            allow="fullscreen; xr-spatial-tracking"
            allowFullScreen
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
