"use client";

import Link from "next/link";
import { useState } from "react";
import { Camera, X, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { TopNav, Footer, Crumbs, ALL_PHOTOS, PHOTO_CATEGORIES } from "@/components/SiteChrome";

const CATEGORIES = PHOTO_CATEGORIES;

export default function GalleryPage() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = cat === "All" ? ALL_PHOTOS : ALL_PHOTOS.filter((p) => p.cat === cat);

  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "Gallery" }]} />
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
              <Camera size={24} /> Photo gallery
            </h1>
            <p className="rf-muted" style={{ marginTop: 4 }}>
              {filtered.length} photos · 3203 172nd St SE, Bothell
            </p>
          </div>
          <Link href="/tour" className="rf-btn-primary">
            <Calendar size={15} /> Schedule tour
          </Link>
        </div>

        <div className="rf-gallery-tabs" style={{ marginBottom: 18, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`rf-tab ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
              {c !== "All" && ` (${ALL_PHOTOS.filter((p) => p.cat === c).length})`}
            </button>
          ))}
        </div>

        <div className="rf-photo-grid">
          {filtered.map((p, i) => (
            <button key={p.src} className="rf-photo-tile" onClick={() => setOpen(i)}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <span className="rf-photo-cat">{p.cat}</span>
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
          <button
            className="rf-lb-nav rf-lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + filtered.length) % filtered.length);
            }}
          >
            <ChevronLeft size={28} />
          </button>
          <img
            src={filtered[open].src}
            alt={filtered[open].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="rf-lb-nav rf-lb-next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % filtered.length);
            }}
          >
            <ChevronRight size={28} />
          </button>
          <div className="rf-lb-caption">
            {filtered[open].cat} · {open + 1} / {filtered.length}
          </div>
        </div>
      )}
    </div>
  );
}
