"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Camera,
  Check,
  FileText,
  Grid2X2,
  Menu,
  QrCode,
  ShieldCheck,
  LockKeyhole,
  Database,
  ServerCog,
  ScanLine,
  X,
} from "lucide-react";

const Logo = ({ dark = false }: { dark?: boolean }) => (
  <Link href="/" className="flex items-center gap-2 font-bold">
    <span className={`grid h-8 w-8 place-items-center rounded-lg ${dark ? "bg-[#e9f2ff] text-[#18345e]" : "bg-[#10213d] text-white"}`}>
      <Grid2X2 className="h-5 w-5" strokeWidth={2.5} />
    </span>
    <span className={dark ? "text-white" : "text-[#10213d]"}>Attend<span className="text-[#176ee9]">X</span></span>
  </Link>
);

const features = [
  {
    icon: QrCode,
    title: "QR attendance",
    description: "Time-limited, session-specific QR codes that refresh automatically to stop sharing outside the room.",
    points: ["Session-specific codes", "Automatic refresh", "Works with any phone camera"],
  },
  {
    icon: ShieldCheck,
    title: "Identity verification",
    description: "Every check-in is tied to a verified student profile and matriculation number.",
    points: ["Matriculation number record", "Institution-verified profiles", "Anti-proxy verification"],
  },
  {
    icon: Camera,
    title: "Photo capture",
    description: "A live selfie is checked to confirm the person scanning is the registered student.",
    points: ["Live capture only", "Clear framing guidance", "Stored with the check-in"],
  },
  {
    icon: Activity,
    title: "Real-time monitoring",
    description: "Lecturers watch check-ins arrive live during the class session.",
    points: ["Live check-in count", "Late arrival visibility", "End session anytime"],
  },
  {
    icon: BarChart3,
    title: "Attendance analytics",
    description: "Spot trends by course and level to support students early.",
    points: ["Trends by course and level", "Department comparisons", "Early warning for low attendance"],
  },
  {
    icon: FileText,
    title: "Digital reports",
    description: "Export clean, auditable attendance reports for any course or date range.",
    points: ["Export to PDF and spreadsheet", "Any date range", "Timestamped and auditable"],
  },
];

const security = [
  [LockKeyhole, "Encrypted in transit", "All data travels over secure, encrypted connections."],
  [ScanLine, "Role-based access", "Users only see records their role permits."],
  [ServerCog, "Consent first", "Students consent before any photo is stored or shared."],
  [Database, "Institution controlled", "Institutions decide who can access their records."],
];

export default function Features() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#10213d]">
      <header className="border-b border-slate-100 bg-white">
        <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 md:px-8">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/how-it-works" className="hover:text-[#176ee9]">How It Works</Link>
            <Link href="/features" className="relative py-6 text-[#176ee9] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#176ee9]">Features</Link>
            <Link href="/institutions" className="hover:text-[#176ee9]">Institutions</Link>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button className="px-4 py-2 text-sm font-semibold">Log in</button>
            <button className="rounded-lg bg-[#176ee9] px-5 py-2.5 text-sm font-semibold text-white">Get Started</button>
          </div>
          <div className="md:hidden">
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-[72px] z-50 bg-white shadow-md">
            <div className="flex flex-col gap-2 px-5 py-4">
              <Link href="/how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-600 hover:text-[#176ee9]">How It Works</Link>
              <Link href="/features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#176ee9]">Features</Link>
              <Link href="/institutions" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-slate-600 hover:text-[#176ee9]">Institutions</Link>
            </div>
            <div className="border-t border-slate-100">
              <div className="flex flex-col gap-2 px-5 py-4">
                <button className="px-4 py-2 text-sm font-semibold">Log in</button>
                <button className="rounded-lg bg-[#176ee9] px-5 py-2.5 text-sm font-semibold text-white">Get Started</button>
              </div>
            </div>
          </div>
        )}
      </header>

      <section className="bg-white px-5 pb-12 pt-12 text-center md:px-8 md:pb-16 md:pt-14">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Features</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-[42px]">Built for verified attendance</h1>
          <p className="mx-auto mt-4 max-w-[520px] text-sm leading-6 text-slate-500">Every part of AttendX is designed to make attendance faster and harder to fake.</p>
        </div>
      </section>

      <section className="px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-12">
        <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-2">
          {features.map(({ icon: Icon, title, description, points }) => (
            <article key={title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_12px_35px_rgba(30,70,130,.05)] md:p-8">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#edf5ff] text-[#176ee9]"><Icon className="h-5 w-5" /></span>
                <div>
                  <h2 className="text-lg font-bold">{title}</h2>
                  <p className="mt-2 max-w-[420px] text-sm leading-6 text-slate-500">{description}</p>
                </div>
              </div>
              <div className="mt-7 border-t border-slate-100 pt-5">
                {points.map(point => (
                  <p key={point} className="mt-2 flex items-center gap-2 text-xs text-slate-600"><Check className="h-3.5 w-3.5 text-[#176ee9]" strokeWidth={2.5} />{point}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#18345e] px-5 py-14 text-white md:px-8 md:py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-[9px] font-bold uppercase tracking-[.18em] text-slate-300">Security and privacy</p>
            <h2 className="mt-3 text-3xl font-bold md:text-[38px]">Student data handled with care</h2>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {security.map(([Icon, title, text]) => {
              const SecurityIcon = Icon as typeof LockKeyhole;
              return (
                <article key={String(title)} className="rounded-xl bg-white/[.07] px-5 py-6">
                  <SecurityIcon className="h-5 w-5 text-slate-300" />
                  <h3 className="mt-5 text-sm font-bold">{String(title)}</h3>
                  <p className="mt-2 text-[11px] leading-5 text-slate-300">{String(text)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1180px] rounded-2xl bg-[#18345e] px-5 py-12 text-center text-white md:py-14">
          <p className="text-[9px] font-bold text-blue-300">✦ Get started today</p>
          <h2 className="mt-4 text-3xl font-bold md:text-[38px]">Ready to retire the paper register?</h2>
          <p className="mx-auto mt-3 max-w-[520px] text-xs leading-5 text-slate-300">Create your student account in minutes, or talk to us about bringing AttendX to your institution.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button className="rounded-lg bg-white px-6 py-3 text-xs font-bold text-[#18345e]">Get Started <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></button>
            <button className="rounded-lg border border-white/30 px-6 py-3 text-xs font-bold">Bring AttendX to my institution</button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0d1b35] px-5 py-11 text-slate-300 md:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div><Logo dark /><p className="mt-5 max-w-[280px] text-xs leading-5 text-slate-400">Smarter attendance. Verified presence. For Nigerian tertiary institutions that take data seriously.</p></div>
          {[
            ["Product", "How it works", "Features", "For institutions"],
            ["About", "Student sign up", "Log in", "Lecturer access", "Administrator access"],
            ["Company", "About AttendX", "Privacy policy", "Terms of use"],
          ].map(([title, ...links]) => (
            <div key={title}><h3 className="text-xs font-bold text-white">{title}</h3><div className="mt-4 space-y-3">{links.map(link => <p key={link} className="text-xs text-slate-400">{link}</p>)}</div></div>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-slate-500 sm:flex-row sm:justify-between"><p>© 2026 AttendX. All rights reserved.</p><p>Built for Nigerian tertiary institutions</p></div>
      </footer>
    </main>
  );
}
