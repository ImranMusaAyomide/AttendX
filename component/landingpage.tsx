"use client";

import { useState } from "react";
import Link from "next/link";

type IconName = "qr" | "scan" | "shield" | "camera" | "pulse" | "chart" | "report" | "users" | "clock" | "lock" | "record" | "building" | "check";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    qr: <><path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3z"/><path d="M15 15h2v2h-2zM19 15h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z"/></>,
    scan: <><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/><path d="M7 12h10M12 7v10"/></>,
    shield: <><path d="M12 3l7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></>,
    camera: <><path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3"/></>,
    pulse: <><path d="M3 12h4l2-5 4 10 2-5h6"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    report: <><path d="M6 3h9l3 3v15H6zM15 3v4h4M9 11h6M9 15h6M9 18h4"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0112 0v2M16 5a3 3 0 010 6M17 14a5 5 0 014 5v1"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/></>,
    record: <><path d="M4 6h16v12H4zM8 10l3 2-3 2zM13 10h4M13 14h3"/></>,
    building: <><path d="M4 21V5l8-3 8 3v16M8 8h2M14 8h2M8 12h2M14 12h2M8 16h2M14 16h2M9 21v-3h6v3"/></>,
    check: <path d="M5 12l4 4L19 6"/>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const problemItems = [
  "Sign-in sheets are slow and inconsistent",
  "Fakes and proxies are easy to miss",
  "Registers look damaged or illegible",
  "No visibility until the audit is ongoing",
];

const solutionItems = [
  "Every check-in fast as a few taps",
  "Records are complete, coupled, and secure",
  "Security is stored digitally",
  "Live view of who was present",
];

const steps = [
  ["qr", "Lecturer generates a QR code", "The lecturer opens a class session and AttendlX generates a unique QR code for that session."],
  ["scan", "Student scans the QR code", "Students in the room scan the code once and their presence is partial."],
  ["scan", "Course selection and live selfie", "The student confirms the course and captures a live selfie for verification."],
  ["record", "Attendance is recorded", "The verified check-in is saved instantly and available to class records."],
] as const;

const features: [IconName, string, string][] = [
  ["qr", "QR attendance", "Time-limited, session-specific QR codes that prevent sharing outside the room."],
  ["shield", "Identity verification", "Every check-in is tied to a verified student profile and matriculation number."],
  ["camera", "Photo capture", "A live selfie is checked to confirm the person scanning is the registered student."],
  ["pulse", "Real-time monitoring", "Lecturers watch check-ins arrive live during the class session."],
  ["chart", "Attendance analytics", "Spot trends by course, department, and week to support students early."],
  ["report", "Digital reports", "Export clean, auditable attendance reports for any course or class range."],
];

const benefits = [
  ["building", "Institution-wide visibility", "One consistent, shared attendance record across faculties and departments."],
  ["clock", "Less administrative work", "No more entering, typing, or searching paper registers."],
  ["lock", "Role-based access", "Students, lecturers, and administrators only see what their role allows."],
  ["record", "Audit-ready records", "Time stamps and automatic student support help verify attendance for every review."],
] as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2 font-bold tracking-tight">
      <span className={`grid h-8 w-8 place-items-center rounded-lg ${light ? "bg-white text-[#101c35]" : "bg-[#101c35] text-white"}`}>
        <Icon name="qr" className="h-5 w-5" />
      </span>
      <span className={light ? "text-white" : "text-[#101c35]"}>Attend<span className="text-[#1e78ef]">X</span></span>
    </div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#10213d]">
      <header className="absolute inset-x-0 top-0 z-30">
        <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-5 md:px-8">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/how-it-works" className="hover:text-[#176ee9]">How It Works</Link>
            <Link href="/features" className="hover:text-[#176ee9]">Features</Link>
            <Link href="/institutions" className="hover:text-[#176ee9]">Institutions</Link>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-lg px-4 py-2 text-sm font-semibold text-[#10213d]">Log in</button>
            <Link href="/onboarding" className="rounded-lg bg-[#176ee9] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200">Get Started</Link>
          </div>
          <button aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white md:hidden">
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </nav>
        {menuOpen && <div className="mx-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl md:hidden">
          <Link href="/how-it-works" onClick={() => setMenuOpen(false)}>How It Works</Link><Link href="/features" onClick={() => setMenuOpen(false)}>Features</Link><Link href="/institutions" onClick={() => setMenuOpen(false)}>Institutions</Link>
          <Link href="/onboarding" onClick={() => setMenuOpen(false)} className="rounded-lg bg-[#176ee9] py-3 text-center font-semibold text-white">Get Started</Link>
        </div>}
      </header>

      <section className="relative bg-white px-5 pb-16 pt-28 md:px-8 md:pb-24 md:pt-36">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[1.08fr_.92fr]">
          <div className="text-center md:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] font-bold text-[#176ee9]">
              <Icon name="qr" className="h-4 w-4" /> QR attendance for Nigerian tertiary institutions
            </div>
            <h1 className="mx-auto max-w-[650px] text-[42px] font-bold leading-[1.08] tracking-[-0.04em] text-[#10213d] sm:text-5xl md:mx-0 md:text-[58px]">
              Attendance Made Smarter.<br /><span className="text-[#176ee9]">Presence Made Verifiable.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[590px] text-base leading-7 text-slate-500 md:mx-0 md:text-lg">
              Say goodbye to paper registers. AttendlX helps educational institutions manage student attendance through a QR-powered, secure process with real-time verification and reports.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <Link href="/onboarding" className="rounded-lg bg-[#176ee9] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(23,110,233,.18)]">Get Started →</Link>
              <Link href="/how-it-works" className="rounded-lg border border-slate-200 bg-white px-6 py-3.5 text-center text-sm font-bold text-[#10213d]">⊙ See How It Works</Link>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-500 md:justify-start">
              {["No paper registers", "Live selfie check-in", "Real-time records"].map(t => <span key={t} className="flex items-center gap-1.5"><Icon name="clock" className="h-3.5 w-3.5 text-slate-400" />{t}</span>)}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="relative min-h-[450px] rounded-[26px] border border-slate-100 bg-[#f7faff] p-5 shadow-[0_18px_60px_rgba(30,70,130,.10)] md:min-h-[480px]">
              <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                <div><p className="text-[10px] text-slate-400">CSC 301 - Data Structures</p><p className="mt-1 text-xs font-bold">Lecture, Fri 10:00 - 12:00</p></div>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-600"><i className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>Live</span>
              </div>
              <div className="absolute left-[15%] right-[15%] top-[82px] grid aspect-square place-items-center rounded-2xl bg-white shadow-[0_12px_35px_rgba(20,50,100,.12)]">
                <div className="grid h-[78%] w-[78%] place-items-center bg-[conic-gradient(#14294c_25%,transparent_0_50%,#14294c_0_75%,transparent_0)] bg-[length:32px_32px] [mask:radial-gradient(circle,transparent_0_8%,black_9%)]">
                  <div className="grid h-12 w-12 place-items-center rounded-lg border-4 border-white bg-[#14294c] text-white"><Icon name="qr" className="h-7 w-7" /></div>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-slate-100 bg-white p-3">
                <p className="text-center text-[10px] text-slate-400">Students present</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[58%] rounded-full bg-[#176ee9]"/></div>
              </div>
              <div className="absolute -bottom-3 -right-3 h-[270px] w-[185px] rotate-[1deg] rounded-[28px] border-[7px] border-[#14294c] bg-white p-3 shadow-2xl sm:-right-8 md:h-[300px] md:w-[205px]">
                <div className="mx-auto h-5 w-16 rounded-b-xl bg-[#14294c]"/>
                <div className="mt-5 text-center"><span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-500"><Icon name="check" className="h-6 w-6" /></span><p className="mt-2 text-[11px] font-bold">Attendance recorded</p><p className="mt-1 text-[8px] text-slate-400">You are marked present</p></div>
                <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-[9px]"><div className="flex justify-between"><span>Course</span><b>CSC 301</b></div><div className="flex justify-between"><span>Time</span><b>10:07 AM</b></div><div className="flex justify-between"><span>Status</span><b className="text-emerald-500">Present</b></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1180px]">
          <div className="mx-auto max-w-[700px] text-center"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Why AttendX</p><h2 className="mt-3 text-3xl font-bold leading-tight md:text-[40px]">Paper registers can't prove who was in the room</h2><p className="mt-4 text-sm leading-6 text-slate-500">AttendlX replaces sign-in sheets with a verified digital check-in that fast, secure and trusted for lecturers and their students every class.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8"><h3 className="flex items-center gap-3 font-bold"><span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-500"><Icon name="report" /></span>Paper registers</h3><div className="mt-6 space-y-4">{problemItems.map(t => <p key={t} className="flex items-center gap-3 text-sm text-slate-500"><span className="grid h-5 w-5 place-items-center rounded-full border border-slate-300 text-xs">✓</span>{t}</p>)}</div></div>
            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_12px_35px_rgba(30,90,170,.06)] md:p-8"><h3 className="flex items-center gap-3 font-bold"><span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-[#176ee9]"><Icon name="scan" /></span>With AttendlX</h3><div className="mt-6 space-y-4">{solutionItems.map(t => <p key={t} className="flex items-center gap-3 text-sm text-slate-600"><span className="grid h-5 w-5 place-items-center rounded-full border border-blue-200 text-xs text-[#176ee9]">✓</span>{t}</p>)}</div></div>
          </div>
        </div>
      </section>

      <section id="how" className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1180px]"><div className="text-center"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#176ee9]">How It Works</p><h2 className="mt-3 text-3xl font-bold md:text-[40px]">Four steps from QR code to verified record</h2></div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([icon, title, text], i) => <div key={title} className={`rounded-xl border p-6 ${i === 3 ? "border-blue-100 bg-white shadow-[0_12px_30px_rgba(23,110,233,.10)]" : "border-slate-100 bg-[#fbfcfe]"}`}><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-[#176ee9] shadow-sm"><Icon name={icon}/></span><span className="text-2xl font-bold text-slate-200">0{i+1}</span></div><h3 className="mt-7 text-lg font-bold leading-6">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>)}</div>
        </div>
      </section>

      <section id="features" className="px-5 py-20 md:px-8 md:py-24"><div className="mx-auto max-w-[1180px]"><div className="text-center"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Features</p><h2 className="mt-3 text-3xl font-bold md:text-[40px]">Everything you need to run verified attendance</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{features.map(([icon,title,text]) => <article key={title} className="rounded-xl border border-slate-100 bg-white p-6 shadow-[0_8px_25px_rgba(30,70,130,.04)]"><span className="grid h-11 w-11 place-items-center rounded-lg bg-blue-50 text-[#176ee9]"><Icon name={icon}/></span><h3 className="mt-5 font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></article>)}</div>
      </div></section>

      <section id="institutions" className="px-5 pb-20 md:px-8 md:pb-24"><div className="mx-auto grid max-w-[1180px] items-center gap-10 rounded-[24px] border border-slate-100 bg-white p-7 shadow-[0_15px_50px_rgba(30,70,130,.05)] md:grid-cols-[1fr_1.1fr] md:p-12">
        <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#176ee9]">For institutions</p><h2 className="mt-3 text-3xl font-bold leading-tight md:text-[40px]">Built for universities, polytechnics and colleges of education</h2><div className="mt-8 space-y-5">{benefits.map(([icon,title,text]) => <div key={title} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-[#176ee9]"><Icon name={icon}/></span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{text}</p></div></div>)}</div></div>
        <div className="rounded-2xl bg-[#f7f9fc] p-5 shadow-sm sm:p-7"><div className="flex items-start justify-between"><div><p className="text-xs font-bold">Faculty of Science</p><p className="mt-1 text-[9px] text-slate-400">Computer Science department</p></div><span className="rounded-full bg-blue-50 px-3 py-1.5 text-[9px] font-bold text-[#176ee9]">Sample data</span></div><div className="mt-6 grid grid-cols-3 gap-3">{[["Courses","48"],["Students","1,204"],["Avg. attendance","86%"]].map(([l,v]) => <div key={l} className="rounded-lg bg-white p-3"><p className="text-[9px] text-slate-400">{l}</p><p className="mt-2 text-xl font-bold">{v}</p></div>)}</div><div className="mt-5 rounded-lg bg-white p-4"><p className="text-[10px] font-bold">By department</p><div className="mt-4 space-y-3">{[["Computer Science","91"],["Mathematics","84"],["Physics","75"],["Microbiology","88"],["Chemistry","82"]].map(([n,v]) => <div key={n}><div className="mb-1 flex justify-between text-[8px]"><span>{n}</span><b>{v}%</b></div><div className="h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#176ee9]" style={{width:`${v}%`}}/></div></div>)}</div></div></div>
      </div></section>

      <section className="px-5 pb-20 md:px-8"><div className="mx-auto max-w-[1180px] rounded-2xl bg-[#18345e] px-5 py-14 text-center text-white md:py-16"><p className="text-[10px] font-bold text-blue-300">✦ Get started today</p><h2 className="mt-4 text-3xl font-bold md:text-[40px]">Ready to retire the paper register?</h2><p className="mt-3 text-sm text-slate-300">Create your student attendance monitor, or talk to us about bringing AttendlX to your institution.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/onboarding" className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#18345e]">Get Started →</Link><button className="rounded-lg border border-white/30 px-6 py-3 text-sm font-bold">Bring AttendlX to my institution</button></div></div></section>

      <footer className="bg-[#0d1b35] px-5 py-12 text-slate-300 md:px-8"><div className="mx-auto grid max-w-[1180px] gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]"><div><Logo light/><p className="mt-5 max-w-[260px] text-xs leading-5">Smarter attendance. Verified presence. Built for institutions that take data seriously.</p></div>{[["Product","How It Works","Features","For institutions"],["About","Student sign up","Log in","Lecturer access"],["Company","About AttendlX","Privacy policy","Terms"]].map(([title,...links]) => <div key={title}><h3 className="text-xs font-bold text-white">{title}</h3><div className="mt-4 space-y-3">{links.map(l => <p key={l} className="text-xs text-slate-400">{l}</p>)}</div></div>)}</div><div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-slate-500 sm:flex-row sm:justify-between"><p>© 2026 AttendX. All rights reserved.</p><p>Built for campuses. Trust in every check-in.</p></div></footer>
    </main>
  );
}
