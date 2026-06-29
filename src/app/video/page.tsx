import type { Metadata } from "next";
import Link from "next/link";
import { Video, Calendar, Box } from "lucide-react";
import { TopNav, Footer, Crumbs } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "House Tour Video — 3203 172nd St SE, Bothell",
  description: "Watch a full video walkthrough of our Bothell rental home.",
};

const VIDEO_URL =
  "https://ucde7b00dcb95f9b7137fab1fc15.dl.dropboxusercontent.com/cd/0/inline/DBjfOe4ZVpsBJrWECe4WZAMlNJwKwGdG4idX2S6o2G-zMMcluVZiaZrgo7RRrkhWvuCCmUB4Tv9rMgWFZ-pZXlzqHyJ694WaQa54VWBpNrVg7lxf7G09OOnvN7b1yYabRqxgzoSTZ2a7qnRMT76UNKqq/file";

export default function VideoPage() {
  return (
    <div>
      <TopNav />
      <Crumbs items={[{ label: "Overview", to: "/" }, { label: "Video tour" }]} />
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
              <Video size={24} /> House tour video
            </h1>
            <p className="rf-muted" style={{ marginTop: 4 }}>
              A complete guided walkthrough of every room.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/virtual-tour" className="rf-btn-outline">
              <Box size={15} /> 3D virtual tour
            </Link>
            <Link href="/tour" className="rf-btn-primary">
              <Calendar size={15} /> Schedule tour
            </Link>
          </div>
        </div>

        <div className="rf-video-wrap">
          <video
            src={VIDEO_URL}
            controls
            playsInline
            preload="metadata"
            poster={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/photos/og.jpg`}
          />
        </div>

        <section className="rf-section" style={{ marginTop: 24 }}>
          <h2 className="rf-h2">
            <Video size={20} /> About this video
          </h2>
          <p className="rf-body">
            This walkthrough covers every level of the home — the chef&apos;s kitchen with new
            shaker cabinets and quartz counters, the freshly redone bathrooms, the new hard-solid
            flooring throughout, the bonus/flex space, and the fully fenced backyard with pergola
            deck. The new roof was completed in 2025.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
