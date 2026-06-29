"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  ChevronLeft,
  MapPin,
  Tv,
  Send,
  ShieldCheck,
  FileText,
  MessageSquare,
} from "lucide-react";
import { TopNav, Footer, Crumbs } from "@/components/SiteChrome";
import { MONTHLY_RENT, AVAILABLE_DATE, AVAILABLE_ISO, CONTACT_EMAIL } from "@/lib/appConfig";

type Intent = "tour" | "apply" | "message";

const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];
const DEFAULT_MOVE_IN = AVAILABLE_ISO;

function buildTourDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const julyFirst = new Date(2026, 6, 1);
  const start = today > julyFirst ? today : julyFirst;

  const out: { d: string; n: number; m: string; iso: string; isDefault: boolean }[] = [];
  const cur = new Date(start);
  for (let i = 0; i < 7; i++) {
    const iso = cur.toISOString().slice(0, 10);
    out.push({
      d: DAY_NAMES[cur.getDay()],
      n: cur.getDate(),
      m: MONTH_NAMES[cur.getMonth()],
      iso,
      isDefault: i === 0,
    });
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}

const times = ["10:00 AM", "11:00 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "6:30 PM"];
const OWNER_EMAIL = CONTACT_EMAIL;

function formToFields(
  form: HTMLFormElement,
  extra: Record<string, string> = {},
): Record<string, string> {
  const fd = new FormData(form);
  const fields: Record<string, string> = { ...extra };
  fd.forEach((value, key) => {
    if (typeof value === "string" && value.trim()) fields[key] = value;
  });
  return fields;
}

async function sendForm(data: {
  formType: "tour" | "message" | "application";
  subject: string;
  fields: Record<string, string>;
}) {
  const res = await fetch("/api/send-form.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || "Could not send. Please email us directly.");
  }
  return res.json();
}

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawIntent = searchParams.get("intent") ?? "tour";
  const intent: Intent =
    rawIntent === "apply" || rawIntent === "message" ? rawIntent : "tour";

  const [submitted, setSubmitted] = useState<null | string>(null);

  const setTab = (t: Intent) => {
    setSubmitted(null);
    router.push(`/tour?intent=${t}`);
  };

  return (
    <div>
      <TopNav />
      <Crumbs
        items={[{ label: "Overview", to: "/" }, { label: "Contact, tour & apply" }]}
      />

      <main className="rf-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
        <div className="rf-grid">
          <div className="rf-main">
            <section className="rf-section">
              <h1 className="rf-h2" style={{ fontSize: 28 }}>
                <MessageCircle size={24} /> Contact, tour & apply
              </h1>
              <p className="rf-muted" style={{ marginTop: 4 }}>
                3203 172nd St SE, Bothell, WA · One place to schedule a tour, ask a question, or
                apply.
              </p>

              <div className="rf-tabs" style={{ marginTop: 18 }}>
                <button
                  className={`rf-pill ${intent === "tour" ? "active" : ""}`}
                  onClick={() => setTab("tour")}
                >
                  <Calendar size={13} /> Schedule tour
                </button>
                <button
                  className={`rf-pill ${intent === "message" ? "active" : ""}`}
                  onClick={() => setTab("message")}
                >
                  <MessageSquare size={13} /> Send message
                </button>
                <button
                  className={`rf-pill ${intent === "apply" ? "active" : ""}`}
                  onClick={() => setTab("apply")}
                >
                  <FileText size={13} /> Apply to rent
                </button>
              </div>
            </section>

            {submitted ? (
              <section className="rf-section">
                <div className="rf-key-things">
                  <h3>
                    <CheckCircle2 size={18} /> {submitted}
                  </h3>
                  <p className="rf-body" style={{ marginTop: 8 }}>
                    We&apos;ll be in touch soon. If you need immediate help, email{" "}
                    <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a> or call{" "}
                    <a href="tel:+14253657211">(425) 365-7211</a>.
                  </p>
                  <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Link href="/" className="rf-btn-outline">
                      <ChevronLeft size={14} /> Back to listing
                    </Link>
                    <button className="rf-btn-primary" onClick={() => setSubmitted(null)}>
                      Submit another
                    </button>
                  </div>
                </div>
              </section>
            ) : intent === "tour" ? (
              <TourForm onDone={(label) => setSubmitted(label)} />
            ) : intent === "message" ? (
              <MessageForm onDone={(label) => setSubmitted(label)} />
            ) : (
              <ApplyForm onDone={(label) => setSubmitted(label)} />
            )}
          </div>

          <Sidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function TourForm({ onDone }: { onDone: (label: string) => void }) {
  const days = React.useMemo(() => buildTourDays(), []);
  const defaultIdx = Math.max(0, days.findIndex((d) => d.isDefault));
  const [mode, setMode] = useState<"in-person" | "video">("in-person");
  const [day, setDay] = useState(defaultIdx);
  const [time, setTime] = useState("11:00 AM");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);
    const dd = days[day];
    const fields = formToFields(e.currentTarget, {
      "Tour type": mode === "in-person" ? "In-person" : "Video",
      "Tour date": `${dd.d} ${dd.m} ${dd.n}, ${new Date(dd.iso).getFullYear()}`,
      "Tour time": time,
    });
    try {
      await sendForm({
        formType: "tour",
        subject: `Tour request — 3203 172nd St SE (${dd.m} ${dd.n}, ${time})`,
        fields,
      });
      onDone("Tour requested");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="rf-section">
        <h2 className="rf-h2">
          <Tv size={20} /> Tour type
        </h2>
        <div className="rf-tour-toggle" style={{ marginTop: 10 }}>
          <button
            className={`rf-pill ${mode === "in-person" ? "active" : ""}`}
            onClick={() => setMode("in-person")}
          >
            <MapPin size={13} /> In-person
          </button>
          <button
            className={`rf-pill ${mode === "video" ? "active" : ""}`}
            onClick={() => setMode("video")}
          >
            <Tv size={13} /> Video tour
          </button>
        </div>
        <p className="rf-muted rf-small" style={{ marginTop: 10 }}>
          {mode === "in-person"
            ? "Meet us at the home. Plan on 20–30 minutes — we'll walk you through every room."
            : "We'll join you on Zoom or FaceTime for a guided walkthrough — great if you're relocating."}
        </p>
      </section>

      <section className="rf-section">
        <h2 className="rf-h2">
          <Calendar size={20} /> Pick a day
        </h2>
        <div className="rf-date-strip rf-desktop-only" style={{ flexWrap: "wrap", marginTop: 10 }}>
          {days.map((dd, i) => (
            <button
              key={dd.iso}
              className={`rf-date ${day === i ? "active" : ""}`}
              onClick={() => setDay(i)}
              style={{ minWidth: 72 }}
              type="button"
            >
              <div style={{ fontSize: 11, opacity: 0.7 }}>{dd.d}</div>
              <div style={{ fontWeight: 700 }}>
                {dd.m} {dd.n}
              </div>
            </button>
          ))}
        </div>
        <input
          className="rf-mobile-only rf-native-input"
          type="date"
          value={days[day]?.iso ?? ""}
          min={days[0]?.iso}
          max={days[days.length - 1]?.iso}
          onChange={(e) => {
            const idx = days.findIndex((d) => d.iso === e.target.value);
            if (idx >= 0) setDay(idx);
          }}
        />
      </section>

      <section className="rf-section">
        <h2 className="rf-h2">
          <Clock size={20} /> Pick a time
        </h2>
        <div className="rf-date-strip rf-desktop-only" style={{ flexWrap: "wrap", marginTop: 10 }}>
          {times.map((t) => (
            <button
              key={t}
              className={`rf-date ${time === t ? "active" : ""}`}
              onClick={() => setTime(t)}
              type="button"
            >
              {t}
            </button>
          ))}
        </div>
        <select
          className="rf-mobile-only rf-native-input"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          {times.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </section>

      <section className="rf-section">
        <h2 className="rf-h2">
          <User size={20} /> Your information
        </h2>
        <form className="rf-tour-form" onSubmit={submit}>
          <div className="rf-form-row">
            <label>
              <span>Full name</span>
              <input name="Full name" required placeholder="Jane Doe" />
            </label>
            <label>
              <span>Email</span>
              <input name="Email" required type="email" placeholder="jane@email.com" />
            </label>
          </div>
          <div className="rf-form-row">
            <label>
              <span>Phone</span>
              <input name="Phone" required type="tel" placeholder="(555) 123-4567" />
            </label>
            <label>
              <span>Desired move-in date</span>
              <input name="Move-in date" type="date" defaultValue={DEFAULT_MOVE_IN} min={DEFAULT_MOVE_IN} />
            </label>
          </div>
          <div className="rf-form-row">
            <label>
              <span>Number of occupants</span>
              <select name="Occupants" defaultValue="2">
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5+</option>
              </select>
            </label>
            <label>
              <span>Smoker?</span>
              <select name="Smoker" defaultValue="No">
                <option>No</option>
                <option>Yes</option>
              </select>
            </label>
          </div>
          <label>
            <span>Message (optional)</span>
            <textarea name="Message" rows={4} placeholder="Anything you'd like us to know?" />
          </label>
          {error && <div className="rf-form-error">{error}</div>}
          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <button type="submit" className="rf-btn-primary" disabled={sending}>
              <Send size={15} />{" "}
              {sending ? "Sending…" : `Request ${mode === "in-person" ? "in-person" : "video"} tour`}
            </button>
            <Link href="/" className="rf-btn-outline">
              Cancel
            </Link>
          </div>
        </form>
      </section>
    </>
  );
}

function MessageForm({ onDone }: { onDone: (label: string) => void }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);
    try {
      await sendForm({
        formType: "message",
        subject: "Rental inquiry — 3203 172nd St SE, Bothell",
        fields: formToFields(e.currentTarget),
      });
      onDone("Message sent");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please email us directly.");
    } finally {
      setSending(false);
    }
  };
  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <MessageSquare size={20} /> Send a quick message
      </h2>
      <p className="rf-muted rf-small" style={{ marginTop: 6 }}>
        We typically respond within 1 hour.
      </p>
      <form className="rf-tour-form" onSubmit={submit} style={{ marginTop: 14 }}>
        <div className="rf-form-row">
          <label>
            <span>Your name</span>
            <input name="Name" required placeholder="Jane Doe" />
          </label>
          <label>
            <span>Email</span>
            <input name="Email" required type="email" />
          </label>
        </div>
        <div className="rf-form-row">
          <label>
            <span>Phone (optional)</span>
            <input name="Phone" type="tel" />
          </label>
          <label>
            <span>Desired move-in date</span>
            <input name="Move-in date" type="date" defaultValue={DEFAULT_MOVE_IN} min={DEFAULT_MOVE_IN} />
          </label>
        </div>
        <label>
          <span>Message</span>
          <textarea
            name="Message"
            required
            rows={5}
            placeholder="When would you like to move in? Any questions?"
          />
        </label>
        {error && <div className="rf-form-error">{error}</div>}
        <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
          <button type="submit" className="rf-btn-primary" disabled={sending}>
            <Send size={15} /> {sending ? "Sending…" : "Send message"}
          </button>
          <Link href="/" className="rf-btn-outline">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}

function ApplyForm({ onDone }: { onDone: (label: string) => void }) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);
    try {
      await sendForm({
        formType: "application",
        subject: "Rental application — 3203 172nd St SE, Bothell",
        fields: formToFields(e.currentTarget),
      });
      onDone("Application submitted");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not submit. Please email us directly.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="rf-section">
      <h2 className="rf-h2">
        <FileText size={20} /> Rental application
      </h2>
      <p className="rf-muted rf-small" style={{ marginTop: 6 }}>
        No application fee. Typically reviewed within 48 hours. Strict no-pets, no-smoking home.
      </p>
      <form className="rf-tour-form" onSubmit={submit} style={{ marginTop: 14 }}>
        <h3 className="rf-h3">Applicant</h3>
        <div className="rf-form-row">
          <label>
            <span>Full legal name</span>
            <input name="Full legal name" required />
          </label>
          <label>
            <span>Date of birth</span>
            <input name="Date of birth" required type="date" />
          </label>
        </div>
        <div className="rf-form-row">
          <label>
            <span>Email</span>
            <input name="Email" required type="email" />
          </label>
          <label>
            <span>Phone</span>
            <input name="Phone" required type="tel" />
          </label>
        </div>

        <h3 className="rf-h3" style={{ marginTop: 8 }}>
          Household
        </h3>
        <div className="rf-form-row">
          <label>
            <span>Total occupants</span>
            <select name="Total occupants" defaultValue="2">
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5+</option>
            </select>
          </label>
          <label>
            <span>Pets</span>
            <select name="Pets" defaultValue="None">
              <option>None</option>
              <option>Cat</option>
              <option>Dog</option>
              <option>Other</option>
            </select>
          </label>
        </div>
        <div className="rf-form-row">
          <label>
            <span>Desired move-in date</span>
            <input
              name="Move-in date"
              required
              type="date"
              defaultValue={DEFAULT_MOVE_IN}
              min={DEFAULT_MOVE_IN}
            />
          </label>
          <label>
            <span>Lease length</span>
            <select name="Lease length" defaultValue="12 months">
              <option>12 months</option>
              <option>18 months</option>
              <option>24 months</option>
            </select>
          </label>
        </div>

        <h3 className="rf-h3" style={{ marginTop: 8 }}>
          Employment & income
        </h3>
        <div className="rf-form-row">
          <label>
            <span>Employer</span>
            <input name="Employer" required />
          </label>
          <label>
            <span>Job title</span>
            <input name="Job title" required />
          </label>
        </div>
        <div className="rf-form-row">
          <label>
            <span>Monthly gross income</span>
            <input name="Monthly gross income" required type="number" placeholder="$" />
          </label>
          <label>
            <span>Years at current job</span>
            <input name="Years at current job" required type="number" step="0.1" />
          </label>
        </div>

        <h3 className="rf-h3" style={{ marginTop: 8 }}>
          Rental history
        </h3>
        <label>
          <span>Current address</span>
          <input name="Current address" required />
        </label>
        <div className="rf-form-row">
          <label>
            <span>Current landlord name</span>
            <input name="Current landlord name" />
          </label>
          <label>
            <span>Landlord phone</span>
            <input name="Landlord phone" type="tel" />
          </label>
        </div>

        <label>
          <span>Anything we should know?</span>
          <textarea name="Notes" rows={4} />
        </label>

        <div style={{ display: "flex", gap: 12, marginTop: 16, alignItems: "center" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, flexDirection: "row" }}>
            <input
              type="checkbox"
              name="Authorization"
              value="Authorized credit/background check"
              required
              style={{ width: "auto" }}
            />
            <span>I authorize a credit and background check</span>
          </label>
        </div>

        {error && <div className="rf-form-error">{error}</div>}
        <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
          <button type="submit" className="rf-btn-primary" disabled={sending}>
            <FileText size={15} /> {sending ? "Submitting…" : "Submit application"}
          </button>
          <Link href="/" className="rf-btn-outline">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}

function Sidebar() {
  return (
    <aside className="rf-side">
      <div
        style={{ position: "sticky", top: 88, display: "flex", flexDirection: "column", gap: 16 }}
      >
        <div className="rf-card">
          <h3 className="rf-h3" style={{ marginTop: 0 }}>
            Property
          </h3>
          <div className="rf-tour-summary">
            <div>
              <MapPin size={14} /> 3203 172nd St SE, Bothell, WA
            </div>
            <div>
              <Calendar size={14} /> Available {AVAILABLE_DATE}
            </div>
            <div>
              <MessageCircle size={14} /> ${MONTHLY_RENT.toLocaleString()} / month · 12-month lease
            </div>
          </div>

          <div style={{ height: 16 }} />
          <h3 className="rf-h3">Reach Deepak directly</h3>
          <a href="tel:+14253657211" className="rf-btn-outline rf-btn-block">
            <Phone size={14} /> (425) 365-7211
          </a>
          <a
            href="mailto:deepakkamboj@gmail.com"
            className="rf-btn-outline rf-btn-block"
            style={{ marginTop: 8 }}
          >
            <Mail size={14} /> deepakkamboj@gmail.com
          </a>

          <div className="rf-key-things" style={{ marginTop: 18 }}>
            <h3>
              <ShieldCheck size={16} /> What to expect
            </h3>
            <ul className="rf-bullets">
              <li>
                <CheckCircle2 size={14} /> Confirmation within 1 hour
              </li>
              <li>
                <CheckCircle2 size={14} /> No application fees
              </li>
              <li>
                <CheckCircle2 size={14} /> No pets, no smoking
              </li>
              <li>
                <CheckCircle2 size={14} /> Bring photo ID for in-person tours
              </li>
            </ul>
          </div>
        </div>

        <div className="rf-card">
          <div className="rf-agent-card">
            <div className="rf-avatar">DK</div>
            <div>
              <div className="rf-agent-name">Deepak Kamboj</div>
              <div className="rf-agent-role">Property owner</div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <a
              href="tel:+14253657211"
              className="rf-muted rf-small"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
              }}
            >
              <Phone size={14} /> (425) 365-7211
            </a>
            <a
              href="mailto:deepakkamboj@gmail.com"
              className="rf-muted rf-small"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                wordBreak: "break-all",
              }}
            >
              <Mail size={14} /> deepakkamboj@gmail.com
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
