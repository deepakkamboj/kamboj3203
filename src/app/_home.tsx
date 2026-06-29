"use client";

import Link from "next/link";
import * as React from "react";
import { useState } from "react";
import {
  Home,
  BedDouble,
  Bath,
  Maximize,
  Calendar,
  DollarSign,
  Car,
  Share2,
  MapPin,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
  Wifi,
  Flame,
  Snowflake,
  ShieldCheck,
  GraduationCap,
  Bus,
  Footprints,
  Bike,
  Volume2,
  Coffee,
  Clock,
  ChevronRight,
  Camera,
  Building2,
  Ruler,
  Layers,
  Tag,
  FileText,
  Zap,
  Tv,
  KeyRound,
  PawPrint,
  CircleParking,
  Sun,
  Trees as Tree,
  ChefHat,
  Sofa,
  WashingMachine,
  Star,
  Send,
  MessageCircle,
  Paintbrush,
  Construction,
} from "lucide-react";
import { ALL_PHOTOS, TopNav, Footer } from "@/components/SiteChrome";
import {
  MONTHLY_RENT,
  SECURITY_DEPOSIT,
  SECURITY_DEPOSIT_MONTHS,
  AVAILABLE_DATE,
  LEASE_TERM_MONTHS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/appConfig";

const HOME_GALLERY_GROUPS: { name: string; icon: React.ReactNode; cats: string[] }[] = [
  { name: "All", icon: <Camera size={14} />, cats: [] },
  {
    name: "Interior",
    icon: <Sofa size={14} />,
    cats: ["Living", "Kitchen", "Dining", "Bedroom", "Primary Bedroom", "Bathroom"],
  },
  { name: "Exterior", icon: <Home size={14} />, cats: ["Exterior", "Backyard"] },
  { name: "Kitchen", icon: <ChefHat size={14} />, cats: ["Kitchen"] },
  { name: "Primary Bedroom", icon: <BedDouble size={14} />, cats: ["Primary Bedroom"] },
  { name: "Bathroom", icon: <Bath size={14} />, cats: ["Bathroom"] },
];

function Gallery() {
  const [active, setActive] = useState("All");
  const matches = (cat: string) => {
    const g = HOME_GALLERY_GROUPS.find((t) => t.name === active);
    if (!g || g.cats.length === 0) return true;
    return g.cats.includes(cat);
  };
  const filtered = ALL_PHOTOS.filter((p) => matches(p.cat));
  const display = (
    filtered.length >= 5 ? filtered : [...filtered, ...ALL_PHOTOS.filter((p) => !filtered.includes(p))]
  ).slice(0, 5);
  return (
    <div className="rf-gallery">
      <div className="rf-gallery-tabs">
        {HOME_GALLERY_GROUPS.map((t) => {
          const count =
            t.cats.length === 0
              ? ALL_PHOTOS.length
              : ALL_PHOTOS.filter((p) => t.cats.includes(p.cat)).length;
          return (
            <button
              key={t.name}
              className={`rf-tab ${active === t.name ? "active" : ""}`}
              onClick={() => setActive(t.name)}
            >
              {t.icon} {t.name} ({count})
            </button>
          );
        })}
      </div>
      <div className="rf-gallery-grid">
        <div className="rf-photo-main" style={{ backgroundImage: `url(${display[0]?.src})` }} />
        <div className="rf-photo-side" style={{ backgroundImage: `url(${display[1]?.src})` }} />
        <div className="rf-photo-side" style={{ backgroundImage: `url(${display[2]?.src})` }} />
        <div className="rf-photo-side" style={{ backgroundImage: `url(${display[3]?.src})` }} />
        <div className="rf-photo-side" style={{ backgroundImage: `url(${display[4]?.src})` }}>
          <Link href="/gallery" className="rf-see-all">
            <Camera size={14} /> See all {ALL_PHOTOS.length} photos
          </Link>
        </div>
      </div>
    </div>
  );
}

function SubNav() {
  return (
    <div className="rf-subnav">
      <div className="rf-container rf-subnav-inner">
        <span className="rf-crumb-hide-sm">
          <span>Washington</span>
          <ChevronRight size={12} />
        </span>
        <span className="rf-crumb-hide-sm">
          <span>Snohomish County</span>
          <ChevronRight size={12} />
        </span>
        <span>
          <span>Bothell, WA 98012</span>
          <ChevronRight size={12} />
        </span>
        <span className="rf-current">3203 172nd St SE</span>
      </div>
    </div>
  );
}

function AddressBanner() {
  const [shared, setShared] = React.useState<string | null>(null);
  const onShare = async () => {
    const url =
      typeof window !== "undefined" ? window.location.href : "https://kamboj.info/";
    const data = {
      title: "Kamboj@3203 — 3203 172nd St SE, Bothell, WA",
      text: "4 bed / 2.5 bath home for rent in Bothell, WA — available July 1, 2026.",
      url,
    };
    type NavWithShare = Navigator & { share?: (d: ShareData) => Promise<void> };
    const nav = typeof navigator !== "undefined" ? (navigator as NavWithShare) : null;
    const canNativeShare = nav !== null && typeof nav.share === "function";
    try {
      if (canNativeShare && nav?.share) {
        await nav.share(data);
        setShared("Shared!");
      } else if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShared("Link copied!");
      } else {
        window.prompt("Copy this link:", url);
        setShared("Link ready");
      }
    } catch (err: unknown) {
      if ((err as Error)?.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(url);
          setShared("Link copied!");
        } catch {
          setShared("Couldn't share");
        }
      } else {
        setShared(null);
        return;
      }
    }
    setTimeout(() => setShared(null), 2000);
  };
  return (
    <section className="rf-section">
      <div className="rf-status">
        <span className="rf-status-dot" /> Available for Rent
      </div>
      <div className="rf-banner-grid">
        <div>
          <div className="rf-price-row">
            <div className="rf-price">${MONTHLY_RENT.toLocaleString()}</div>
            <div className="rf-price-period">/ month</div>
          </div>
          <div className="rf-deposit">
            ${SECURITY_DEPOSIT.toLocaleString()} security deposit ({SECURITY_DEPOSIT_MONTHS} months) · {LEASE_TERM_MONTHS}-month lease · Available {AVAILABLE_DATE}
          </div>
          <div className="rf-secondary-stats">
            <span className="stat">
              <BedDouble size={16} /> <strong>4</strong> beds
            </span>
            <span className="dot" />
            <span className="stat">
              <Bath size={16} /> <strong>2.5</strong> baths
            </span>
            <span className="dot" />
            <span className="stat">
              <Maximize size={16} /> <strong>2,540</strong> sq ft
            </span>
            <span className="dot" />
            <span className="stat">
              <Car size={16} /> <strong>2</strong> car garage
            </span>
          </div>
          <h1 className="rf-address">
            <MapPin size={20} /> 3203 172nd St SE, Bothell, WA 98012
          </h1>
        </div>
        <div className="rf-banner-actions">
          <button className="rf-btn-outline" onClick={onShare}>
            <Share2 size={15} /> {shared ?? "Share"}
          </button>
        </div>
      </div>
      <aside className="rf-note" role="note" aria-label="Important rental note">
        <div className="rf-note-icon">
          <ShieldCheck size={18} />
        </div>
        <div>
          <strong>Please note:</strong> the detached third garage and adjoining workshop area are{" "}
          <strong>not part of the rental</strong> and will remain closed off. The square footage of
          the house and all features listed below are based on this fact.
        </div>
      </aside>
    </section>
  );
}

function KeyStats() {
  const items = [
    { icon: <Home size={18} />, v: "Single-family", l: "Type" },
    { icon: <Calendar size={18} />, v: "2002", l: "Year built" },
    { icon: <Ruler size={18} />, v: "6,098 sq ft", l: "Lot size" },
    { icon: <Layers size={18} />, v: "2 stories", l: "Levels" },
    { icon: <PawPrint size={18} />, v: "No pets", l: "Pet policy" },
    { icon: <CircleParking size={18} />, v: "2 spaces", l: "Parking" },
  ];
  return (
    <section className="rf-section">
      <div className="rf-keystats">
        {items.map((i) => (
          <div key={i.l} className="rf-keystat">
            <div className="rf-keystat-icon">{i.icon}</div>
            <div className="rf-keystat-value">{i.v}</div>
            <div className="rf-keystat-label">{i.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <Home size={20} /> About this rental
      </h2>
      <p className="rf-body">
        Welcome to our home tucked into a quiet neighborhood in Bothell, WA. We&rsquo;re excited to
        offer it as a long-term rental to a great family or professionals who&rsquo;ll love it as
        much as we do. Bright, light-filled rooms with soaring cathedral
        ceilings in the formal living and dining areas, gleaming hardwood floors, and an open-concept
        layout designed for everyday living and entertaining. The chef&rsquo;s kitchen features white
        shaker cabinetry, quartz countertops, mosaic tile backsplash, an oversized island, and
        high-end stainless-steel appliances. The casual dining area overlooks the spacious family room
        and flows seamlessly to the expansive composite deck with pergola and a peaceful, private
        backyard. Upstairs offers a generous bonus/media room with built-ins, three bedrooms, a
        remodeled bath, and a luxurious Primary Suite with dual sink vanity, soaking tub, oversized
        walk-in shower, ceramic marble tile flooring, and walk-in closet. Please note: the detached
        third garage and adjoining workshop area are not part of the rental and will remain closed off.
      </p>
      <div className="rf-key-things">
        <h3>
          <Sparkles size={16} /> What makes this home special
        </h3>
        <ul className="rf-bullets">
          <li>
            <CheckCircle2 size={14} /> Private cul-de-sac location with no through traffic — quiet
            and safe for kids.
          </li>
          <li>
            <CheckCircle2 size={14} /> Completely remodeled: new windows, roof, millwork, doors,
            lighting, paint, and central A/C.
          </li>
          <li>
            <CheckCircle2 size={14} /> Chef&rsquo;s kitchen with white shaker cabinets, quartz counters,
            oversized island, and stainless appliances.
          </li>
          <li>
            <CheckCircle2 size={14} /> Expansive composite deck with pergola and fully-fenced private
            backyard.
          </li>
          <li>
            <CheckCircle2 size={14} /> Whole-house standby generator for total peace of mind.
          </li>
        </ul>
      </div>
    </section>
  );
}

function Renovations() {
  const items = [
    {
      icon: <Home size={20} />,
      t: "Brand-new roof",
      s: "Architectural composition, full tear-off (2025)",
    },
    { icon: <Layers size={20} />, t: "New hard-solid floors", s: "Solid hardwood throughout main level" },
    {
      icon: <ChefHat size={20} />,
      t: "All-new kitchen",
      s: "Shaker cabinets, quartz, stainless appliances",
    },
    {
      icon: <Bath size={20} />,
      t: "All-new bathrooms",
      s: "Tile, vanities, fixtures — taken to the studs",
    },
    { icon: <Paintbrush size={20} />, t: "Fresh paint", s: "Interior + exterior, neutral palette" },
    { icon: <Construction size={20} />, t: "New windows & doors", s: "Energy-efficient, double-pane" },
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <Sparkles size={20} /> Everything is new
      </h2>
      <p className="rf-muted" style={{ marginBottom: 14 }}>
        We took this home down to the studs in the kitchen and baths and rebuilt with premium
        finishes — roof, hard-solid floors, kitchen, and bathrooms are all new.
      </p>
      <div className="rf-highlights">
        {items.map((i) => (
          <div key={i.t} className="rf-highlight">
            {i.icon}
            <div className="rf-highlight-title">{i.t}</div>
            <div className="rf-highlight-sub">{i.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    { icon: <Snowflake size={20} />, t: "Central A/C", s: "Forced-air heat + cool" },
    { icon: <Wifi size={20} />, t: "Xfinity ready", s: "High-speed internet" },
    { icon: <Flame size={20} />, t: "Whole-house generator", s: "Never lose power" },
    { icon: <WashingMachine size={20} />, t: "In-unit W/D", s: "Washer + dryer included" },
    { icon: <ShieldCheck size={20} />, t: "Fully fenced yard", s: "Pet & kid friendly" },
    { icon: <Tree size={20} />, t: "Pergola deck", s: "Outdoor entertaining" },
    { icon: <KeyRound size={20} />, t: "Smart locks", s: "Keyless entry" },
    { icon: <Sun size={20} />, t: "Skylights", s: "Natural light throughout" },
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <Star size={20} /> Features & amenities
      </h2>
      <div className="rf-highlights">
        {items.map((i) => (
          <div key={i.t} className="rf-highlight">
            {i.icon}
            <div className="rf-highlight-title">{i.t}</div>
            <div className="rf-highlight-sub">{i.s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MoveIn() {
  const items = [
    { icon: <Calendar size={18} />, l: "Available", v: AVAILABLE_DATE },
    { icon: <Clock size={18} />, l: "Lease term", v: `${LEASE_TERM_MONTHS} months minimum` },
    { icon: <DollarSign size={18} />, l: "Security deposit", v: `$${SECURITY_DEPOSIT.toLocaleString()} (${SECURITY_DEPOSIT_MONTHS} months)` },
    { icon: <FileText size={18} />, l: "Application fee", v: "None" },
    { icon: <PawPrint size={18} />, l: "Pets", v: "No pets" },
    { icon: <Flame size={18} />, l: "Smoking", v: "No smoking" },
    { icon: <Tag size={18} />, l: "Utilities", v: "Tenant pays all" },
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <KeyRound size={20} /> Move-in details
      </h2>
      <div className="rf-movein">
        {items.map((i) => (
          <div key={i.l} className="rf-movein-item">
            {i.icon}
            <div>
              <div className="rf-movein-label">{i.l}</div>
              <div className="rf-movein-value">{i.v}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const LOCATION_DATA: Record<string, { q: string; places: { name: string; meta: string }[] }> = {
  Schools: {
    q: "schools near 3203 172nd St SE Bothell WA",
    places: [
      { name: "Penny Creek Elementary", meta: "Public · PreK–5 · 0.4 mi · 6/10" },
      { name: "Gateway Middle School", meta: "Public · 6–8 · 1.2 mi · 5/10" },
      { name: "Cascade High School", meta: "Public · 9–12 · 2.8 mi · 7/10" },
      { name: "Archbishop Murphy High School", meta: "Private · 9–12 · 1.6 mi" },
    ],
  },
  Places: {
    q: "restaurants shops near 3203 172nd St SE Bothell WA",
    places: [
      { name: "Bothell Landing", meta: "Shops & dining · 1.2 mi" },
      { name: "Canyon Park Shopping Center", meta: "Shopping plaza · 1.5 mi" },
      { name: "PCC Community Market", meta: "Grocery · 1.4 mi" },
      { name: "Trader Joe's", meta: "Grocery · 1.6 mi" },
      { name: "Starbucks (Bothell)", meta: "Coffee · 0.8 mi" },
    ],
  },
  Parks: {
    q: "parks near 3203 172nd St SE Bothell WA",
    places: [
      { name: "Silver Creek Park", meta: "Playground & trails · 0.5 mi" },
      { name: "Blyth Park", meta: "Trails & picnic area · 1.2 mi" },
      { name: "North Creek Park", meta: "Boardwalk & wetlands · 3.2 mi" },
      { name: "Tambark Creek Park", meta: "Trails & dog park · 2.5 mi" },
    ],
  },
  Transit: {
    q: "bus stops near 3203 172nd St SE Bothell WA",
    places: [
      { name: "Community Transit Route 105", meta: "Bus · 0.3 mi to nearest stop" },
      { name: "Bothell Park & Ride", meta: "Park & ride · 2.1 mi" },
      { name: "Ash Way Park & Ride", meta: "Park & ride · 4.0 mi" },
      { name: "Lynnwood Link Light Rail", meta: "Light rail · 7.5 mi" },
    ],
  },
};

function Location() {
  const tabs = [
    { name: "Schools", icon: <GraduationCap size={14} /> },
    { name: "Places", icon: <Coffee size={14} /> },
    { name: "Parks", icon: <Tree size={14} /> },
    { name: "Transit", icon: <Bus size={14} /> },
  ];
  const [active, setActive] = useState("Schools");
  const data = LOCATION_DATA[active];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <MapPin size={20} /> Around the home
      </h2>
      <div className="rf-tabs">
        {tabs.map((t) => (
          <button
            key={t.name}
            className={`rf-pill ${active === t.name ? "active" : ""}`}
            onClick={() => setActive(t.name)}
          >
            {t.icon} {t.name}
          </button>
        ))}
      </div>
      <div className="rf-map-placeholder">
        <iframe
          title={`Map — ${active}`}
          key={active}
          src={`https://www.google.com/maps?q=${encodeURIComponent(data.q)}&t=m&z=14&output=embed`}
          width="100%"
          height="520"
          style={{ border: 0, display: "block" }}
          loading="lazy"
        />
      </div>
      <ul
        className="rf-location-list"
        style={{ marginTop: 12, listStyle: "none", padding: 0, display: "grid", gap: 8 }}
      >
        {data.places.map((p) => (
          <li
            key={p.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              padding: "10px 12px",
              border: "1px solid var(--rf-border)",
              borderRadius: 10,
            }}
          >
            <span style={{ fontWeight: 600 }}>{p.name}</span>
            <span className="rf-muted rf-small">{p.meta}</span>
          </li>
        ))}
      </ul>
      <p className="rf-muted rf-small" style={{ marginTop: 10 }}>
        <Link href="/location">See full neighborhood map & details →</Link>
      </p>
    </section>
  );
}

function Lifestyle() {
  const items = [
    { icon: <Footprints size={20} />, score: "4.1", label: "Car-dependent", sub: "Most errands require a car" },
    { icon: <Bike size={20} />, score: "4.7", label: "Some bikeability", sub: "Minimal bike infrastructure" },
    { icon: <Volume2 size={20} />, score: "9.8", label: "Quiet zone", sub: "Virtually no nearby noise" },
    { icon: <Coffee size={20} />, score: "1.5", label: "Few amenities", sub: "Few cafés nearby" },
    {
      icon: <Tree size={20} />,
      score: "8.4",
      label: "Calm vibe",
      sub: "Calm at all hours",
    },
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <Footprints size={20} /> Neighborhood lifestyle
      </h2>
      <div className="rf-lifestyle">
        {items.map((i) => (
          <div key={i.label} className="rf-life-card">
            {i.icon}
            <div className="rf-life-score">
              {i.score}
              <span>/10</span>
            </div>
            <div className="rf-life-label">{i.label}</div>
            <div className="rf-life-sub">{i.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const detailGroups = [
  {
    name: "Parking",
    icon: <Car size={16} />,
    sub: [
      {
        h: "Parking",
        items: [
          "Attached 2-car garage (included)",
          "Driveway parking for up to 3 vehicles",
          "Detached 3rd garage & workshop NOT included — closed off",
        ],
      },
    ],
  },
  {
    name: "Interior",
    icon: <Sofa size={16} />,
    sub: [
      { h: "Bedrooms", items: ["4 bedrooms total", "All 4 bedrooms on upper level"] },
      {
        h: "Bathrooms",
        items: [
          "2 full + 1 half bath",
          "1 half bath on main level",
          "2 full baths on upper level",
          "2 bathtubs, 3 showers",
        ],
      },
      {
        h: "Main level rooms",
        items: [
          "Entry hall",
          "Kitchen with eating space",
          "Formal dining room",
          "Living room",
          "Family room",
          "Half bath",
          "Utility room",
        ],
      },
      {
        h: "Upper level rooms",
        items: [
          "Primary bedroom + en-suite full bath",
          "3 additional bedrooms",
          "Full hall bath",
          "Bonus / media room",
        ],
      },
      {
        h: "Heating & cooling",
        items: ["Forced-air heating", "Central A/C", "Natural gas + electric"],
      },
      {
        h: "Interior features",
        items: [
          "Ceiling fans",
          "High-tech cabling",
          "Walk-in pantry",
          "Skylights",
          "Vaulted ceilings",
          "Walk-in closets",
          "Wired for generator",
        ],
      },
      {
        h: "Flooring",
        items: ["Hardwood, ceramic tile, marble, carpet, polished concrete in flex space"],
      },
      {
        h: "Appliances included",
        items: [
          "Refrigerator",
          "Stainless dishwasher",
          "Microwave",
          "Gas range / stove",
          "Garbage disposal",
          "Washer & dryer",
        ],
      },
    ],
  },
  {
    name: "Exterior & lot",
    icon: <Tree size={16} />,
    sub: [
      {
        h: "Construction",
        items: ["Cement plank, stone & wood siding", "Composition roof", "Built on lot, 2002"],
      },
      {
        h: "Lot",
        items: [
          "6,098 sq ft (0.14 acres)",
          "Cul-de-sac location",
          "Paved street with sidewalk",
          "Level topography",
        ],
      },
      {
        h: "Outdoor features",
        items: [
          "Composite deck with pergola",
          "Fully-fenced backyard",
          "Covered front porch",
          "Patio area",
        ],
      },
    ],
  },
  {
    name: "Utilities",
    icon: <Zap size={16} />,
    sub: [
      {
        h: "Water & sewer",
        items: [
          "Public water — Silver Lake Water District",
          "Sewer connected — Silver Lake Water District",
        ],
      },
      {
        h: "Power",
        items: ["Sno. Co. PUD", "Whole-house standby generator included"],
      },
      { h: "Internet & cable", items: ["Xfinity (high-speed cable + internet ready)"] },
      {
        h: "Estimated monthly utilities",
        items: ["Electric ~$104/mo", "Gas ~$80/mo (seasonal)", "Water/sewer/garbage ~$120/mo"],
      },
    ],
  },
  {
    name: "Location & community",
    icon: <MapPin size={16} />,
    sub: [
      {
        h: "Schools (Everett SD)",
        items: ["Penny Creek Elementary", "Gateway Middle School", "Cascade High School"],
      },
      {
        h: "Directions",
        items: [
          "From I-5, exit 128th St SW east. 128th becomes 132nd. Right at Seattle Hill Rd, right at 137th SE, back to the cul-de-sac.",
        ],
      },
      { h: "Community", items: ["Quiet Bothell neighborhood", "Bus line nearby", "HOA may apply"] },
    ],
  },
];

function PropertyDetails() {
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <FileText size={20} /> Property details
      </h2>
      {detailGroups.map((g) => (
        <div key={g.name} className="rf-detail-group">
          <h3 className="rf-detail-group-title">
            {g.icon} {g.name}
          </h3>
          <div className="rf-detail-cols">
            {g.sub.map((s) => (
              <div key={s.h} className="rf-detail-sub">
                <h4 className="rf-detail-sub-title">{s.h}</h4>
                <ul>
                  {s.items.map((item, n) => (
                    <li key={n}>· {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function Schools() {
  const schools = [
    { rating: "6", name: "Penny Creek Elementary", level: "Public · PreK–5 · Everett SD", dist: "0.4 mi" },
    { rating: "5", name: "Gateway Middle School", level: "Public · 6–8 · Everett SD", dist: "1.2 mi" },
    { rating: "7", name: "Cascade High School", level: "Public · 9–12 · Everett SD", dist: "2.8 mi" },
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <GraduationCap size={20} /> Assigned schools
      </h2>
      <div className="rf-schools">
        {schools.map((s) => (
          <div key={s.name} className="rf-school">
            <div className="rf-school-rating">
              {s.rating}
              <span>/10</span>
            </div>
            <div>
              <div className="rf-school-name">{s.name}</div>
              <div className="rf-muted rf-small">
                {s.level} · {s.dist} away
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PublicFacts() {
  const rows = [
    ["Beds", "4", "Style", "Single-family residential"],
    ["Baths", "2.5", "Year built", "2002"],
    ["Living area", "2,540 sq ft", "County", "Snohomish"],
    ["Stories", "2", "APN", "—"],
    ["Lot size", "—", "Building name", "—"],
  ];
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <Building2 size={20} /> Public facts
      </h2>
      <table className="rf-table rf-facts">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r[0]}</td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Owner() {
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <MessageCircle size={20} /> A note from the owner
      </h2>
      <p className="rf-body">
        We bought this home, remodeled it top to bottom, and lived in it as a family — every upgrade
        was chosen with care. We&rsquo;re relocating for work and would love to hand it off to tenants
        who&rsquo;ll treat it like their own. We&rsquo;re responsive landlords (24-hour reply on
        weekdays), and a local property manager handles maintenance so you&rsquo;ll never wait on a
        repair. Reach out — happy to answer any questions before your tour.
      </p>
    </section>
  );
}

function ContactCard() {
  return (
    <div className="rf-card rf-contact">
      <div className="rf-contact-price">
        ${MONTHLY_RENT.toLocaleString()} <span>/ mo</span>
      </div>
      <div className="rf-contact-meta">4 bd · 2.5 ba · 2,540 sq ft · Available {AVAILABLE_DATE}</div>

      <div style={{ height: 14 }} />
      <Link href="/tour?intent=tour" className="rf-btn-primary rf-btn-block">
        <Calendar size={15} /> Schedule a tour
      </Link>
      <Link
        href="/tour?intent=message"
        className="rf-btn-outline rf-btn-block"
        style={{ marginTop: 8 }}
      >
        <Send size={15} /> Send a message
      </Link>
      <Link
        href="/tour?intent=apply"
        className="rf-btn-outline rf-btn-block"
        style={{ marginTop: 8 }}
      >
        <Tv size={15} /> Apply to rent
      </Link>

      <div style={{ height: 16 }} />
      <a href={`tel:${CONTACT_PHONE}`} className="rf-btn-outline rf-btn-block">
        <Phone size={14} /> {CONTACT_PHONE_DISPLAY}
      </a>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className="rf-btn-outline rf-btn-block"
        style={{ marginTop: 8 }}
      >
        <Mail size={14} /> {CONTACT_EMAIL}
      </a>

      <p className="rf-muted rf-small" style={{ marginTop: 12, textAlign: "center" }}>
        We typically respond within 1 hour.
      </p>
    </div>
  );
}

function AgentCard() {
  return (
    <div className="rf-card">
      <div className="rf-agent-card">
        <div className="rf-avatar">DK</div>
        <div>
          <div className="rf-agent-name">Deepak Kamboj</div>
          <div className="rf-agent-role">Property owner</div>
          <div className="rf-muted rf-small" style={{ marginTop: 4 }}>
            (425) 365-7211 · deepakkamboj@gmail.com
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <a href="tel:+14253657211" className="rf-btn-outline" style={{ flex: 1, justifyContent: "center" }}>
          <Phone size={14} /> Call
        </a>
        <a
          href="mailto:deepakkamboj@gmail.com"
          className="rf-btn-outline"
          style={{ flex: 1, justifyContent: "center" }}
        >
          <Mail size={14} /> Email
        </a>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <TopNav />
      <SubNav />
      <Gallery />
      <main className="rf-container">
        <div className="rf-grid">
          <div className="rf-main">
            <AddressBanner />
            <KeyStats />
            <About />
            <Renovations />
            <Highlights />
            <MoveIn />
            <Location />
            <Lifestyle />
            <PropertyDetails />
            <Schools />
            <PublicFacts />
            <Owner />
          </div>
          <aside className="rf-side">
            <div style={{ position: "sticky", top: 88, display: "flex", flexDirection: "column", gap: 16 }}>
              <ContactCard />
              <AgentCard />
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
