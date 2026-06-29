"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Home,
  Calendar,
  Phone,
  Camera,
  FileText,
  MapPin,
  Mail,
  Instagram,
  Facebook,
  Video,
  Box,
  HelpCircle,
  ChevronRight,
  Layers,
  Menu,
  X,
} from "lucide-react";

export function TopNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  const close = () => setOpen(false);
  const active = (href: string, exact = false) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <header className="rf-topnav">
      <div className="rf-topnav-inner">
        <Link href="/" className="rf-logo" onClick={close}>
          <span className="rf-logo-mark">
            <Home size={16} />
          </span>
          Kamboj@3203
        </Link>
        <nav className="rf-topnav-links">
          <Link href="/" className={active("/", true) ? "rf-active" : ""}>
            Overview
          </Link>
          <Link href="/gallery" className={active("/gallery") ? "rf-active" : ""}>
            Gallery
          </Link>
          <Link href="/floor-plan" className={active("/floor-plan") ? "rf-active" : ""}>
            Floor Plans
          </Link>
          <Link href="/video" className={active("/video") ? "rf-active" : ""}>
            Video
          </Link>
          <Link href="/virtual-tour" className={active("/virtual-tour") ? "rf-active" : ""}>
            3D Tour
          </Link>
          <Link href="/location" className={active("/location") ? "rf-active" : ""}>
            Location
          </Link>
          <Link href="/faq" className={active("/faq") ? "rf-active" : ""}>
            FAQ
          </Link>
        </nav>
        <div className="rf-topnav-account">
          <a href="tel:+14253657211" className="rf-btn-outline rf-hide-mobile">
            <Phone size={15} />
            <span>(425) 365-7211</span>
          </a>
          <Link href="/tour" className="rf-btn-primary rf-hide-mobile">
            <Calendar size={15} />
            <span>Schedule tour</span>
          </Link>
          <button
            type="button"
            className="rf-nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <>
          <div className="rf-mobile-backdrop" onClick={close} />
          <nav className="rf-mobile-menu" role="dialog" aria-label="Main menu">
            <Link href="/" onClick={close}>
              <Home size={16} />
              <span>Overview</span>
            </Link>
            <Link href="/gallery" onClick={close}>
              <Camera size={16} />
              <span>Gallery</span>
            </Link>
            <Link href="/floor-plan" onClick={close}>
              <Layers size={16} />
              <span>Floor Plans</span>
            </Link>
            <Link href="/video" onClick={close}>
              <Video size={16} />
              <span>Video</span>
            </Link>
            <Link href="/virtual-tour" onClick={close}>
              <Box size={16} />
              <span>3D Tour</span>
            </Link>
            <Link href="/location" onClick={close}>
              <MapPin size={16} />
              <span>Location</span>
            </Link>
            <Link href="/faq" onClick={close}>
              <HelpCircle size={16} />
              <span>FAQ</span>
            </Link>
            <Link href="/apply" onClick={close}>
              <FileText size={16} />
              <span>Apply</span>
            </Link>
            <a href="tel:+14253657211" onClick={close}>
              <Phone size={16} />
              <span>(425) 365-7211</span>
            </a>
            <Link href="/tour" onClick={close} className="rf-mobile-cta">
              <Calendar size={16} />
              <span>Schedule tour</span>
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <div className="rf-subnav">
      <div className="rf-container rf-subnav-inner">
        {items.map((it, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {it.to ? (
              <Link href={it.to}>{it.label}</Link>
            ) : (
              <span className="rf-current">{it.label}</span>
            )}
            {i < items.length - 1 && <ChevronRight size={12} />}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="rf-footer">
      <div className="rf-container">
        <div className="rf-footer-cols">
          <div>
            <h4>Kamboj@3203</h4>
            <p className="rf-footer-brand">
              3203 172nd St SE
              <br />
              Bothell, WA 98012
              <br />
              Available July 1, 2026
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/">
              <Home size={14} />
              <span>Overview</span>
            </Link>
            <Link href="/gallery">
              <Camera size={14} />
              <span>Photo gallery</span>
            </Link>
            <Link href="/floor-plan">
              <Layers size={14} />
              <span>Floor plans</span>
            </Link>
            <Link href="/video">
              <Video size={14} />
              <span>House tour video</span>
            </Link>
            <Link href="/virtual-tour">
              <Box size={14} />
              <span>3D virtual tour</span>
            </Link>
            <Link href="/location">
              <MapPin size={14} />
              <span>Location & schools</span>
            </Link>
            <Link href="/faq">
              <HelpCircle size={14} />
              <span>FAQ</span>
            </Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+14253657211">
              <Phone size={14} />
              <span>(425) 365-7211</span>
            </a>
            <a href="mailto:deepakkamboj@gmail.com">
              <Mail size={14} />
              <span>deepakkamboj@gmail.com</span>
            </a>
            <Link href="/tour">
              <Calendar size={14} />
              <span>Schedule tour</span>
            </Link>
            <Link href="/apply">
              <FileText size={14} />
              <span>Apply now</span>
            </Link>
          </div>
          <div>
            <h4>Follow</h4>
            <a href="#">
              <Instagram size={14} />
              <span>Instagram</span>
            </a>
            <a href="#">
              <Facebook size={14} />
              <span>Facebook</span>
            </a>
          </div>
        </div>
        <div className="rf-footer-bottom">
          <span>© 2026 Kamboj@3203. Equal Housing Opportunity.</span>
          <span style={{ display: "inline-flex", gap: 12, alignItems: "center" }}>
            <Link href="/privacy" style={{ display: "inline", fontSize: "inherit" }}>Privacy</Link>
            <span style={{ opacity: 0.4 }}>·</span>
            <Link href="/terms" style={{ display: "inline", fontSize: "inherit" }}>Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

const PHOTO_TAGS: Record<number, string> = {
  0: "Exterior", 1: "Exterior", 2: "Exterior",
  3: "Living", 4: "Living", 5: "Living",
  6: "Kitchen", 7: "Kitchen",
  8: "Dining",
  9: "Primary Bedroom",
  10: "Bedroom", 11: "Bedroom",
  12: "Bathroom", 13: "Bathroom",
  14: "Backyard",
  15: "Backyard",
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const ALL_PHOTOS: { src: string; cat: string; alt: string }[] = Array.from(
  { length: 16 },
  (_, i) => {
    const src = i === 0 ? `${BASE_PATH}/photos/2521923_0.jpg` : `${BASE_PATH}/photos/2521923_${i}_0.jpg`;
    const cat = PHOTO_TAGS[i] ?? "Exterior";
    return { src, cat, alt: `${cat} — photo ${i + 1}` };
  },
);

export const PHOTO_CATEGORIES = [
  "All",
  "Exterior",
  "Living",
  "Kitchen",
  "Dining",
  "Primary Bedroom",
  "Bedroom",
  "Bathroom",
  "Backyard",
];
