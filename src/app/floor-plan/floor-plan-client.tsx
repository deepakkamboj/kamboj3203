"use client";

import { useState } from "react";
import { Layers, X } from "lucide-react";
import { TopNav, Footer, Crumbs, ALL_PHOTOS } from "@/components/SiteChrome";

const floorPlans = ALL_PHOTOS.filter((p) => p.cat === "Layout");

export default function FloorPlanPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "Floor Plans" }]} />
      <main className="rf-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
        <div style={{ marginBottom: 18 }}>
          <h1 className="rf-h2" style={{ fontSize: 28 }}>
            <Layers size={24} /> Floor plans
          </h1>
          <p className="rf-muted" style={{ marginTop: 4 }}>
            Layouts for 3203 172nd St SE, Bothell
          </p>
        </div>

        <div className="rf-floorplan-grid">
          {floorPlans.map((p, i) => (
            <button key={p.src} className="rf-floorplan-tile" onClick={() => setOpen(i)}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <span className="rf-floorplan-label">{p.alt.replace(" —", " — Floor plan")}</span>
            </button>
          ))}
        </div>
      </main>
      <Footer />

      {open !== null && (
        <div className="rf-lightbox" onClick={() => setOpen(null)}>
          <button className="rf-lb-close" onClick={() => setOpen(null)}>
            <X size={24} />
          </button>
          <img
            src={floorPlans[open].src}
            alt={floorPlans[open].alt}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "95vw", maxHeight: "90vh", objectFit: "contain", borderRadius: 12 }}
          />
          <div className="rf-lb-caption">{floorPlans[open].alt}</div>
        </div>
      )}
    </div>
  );
}
