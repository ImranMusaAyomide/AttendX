"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Grid2X2,
  Landmark,
  Mail,
  Menu,
  Network,
  Phone,
  Search,
  UserCheck,
  Wrench,
  BookOpen,
  Download,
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

const institutionTypes = [
  [Landmark, "Universities", "Large lecture theatres, many faculties and departments, and multiple academic levels."],
  [Wrench, "Polytechnics", "ND and HND programmes with practical classes, workshops and lab sessions."],
  [Building2, "Colleges of education", "NCE programmes, teaching practice periods and departmental courses."],
];

const controls = [
  [Network, "Faculty and department structure"],
  [UserCheck, "Lecturer invitations and approvals"],
  [UserCheck, "Student verification review"],
  [CalendarDays, "Academic sessions and semesters"],
  [BookOpen, "Course registration lists"],
  [Download, "Institution-wide reports"],
];

export default function Institution() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#10213d]">
      <header className="relative z-30 border-b border-slate-100 bg-white">
        <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 md:px-8">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/how-it-works" className="hover:text-[#176ee9]">How It Works</Link>
            <Link href="/features" className="hover:text-[#176ee9]">Features</Link>
            <Link href="/institutions" className="relative py-6 text-[#176ee9] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#176ee9]">Institutions</Link>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <button className="px-4 py-2 text-sm font-semibold">Log in</button>
            <button className="rounded-lg bg-[#176ee9] px-5 py-2.5 text-sm font-semibold text-white">Get Started</button>
          </div>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 md:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {menuOpen && <div className="absolute left-0 right-0 top-[72px] flex flex-col gap-2 border-t border-slate-100 bg-white px-5 py-4 shadow-lg md:hidden">
          <Link href="/how-it-works" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium">How It Works</Link>
          <Link href="/features" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium">Features</Link>
          <Link href="/institutions" onClick={() => setMenuOpen(false)} className="py-2 text-sm font-medium text-[#176ee9]">Institutions</Link>
          <button className="mt-2 rounded-lg bg-[#176ee9] py-3 text-sm font-semibold text-white">Get Started</button>
        </div>}
      </header>

      <section className="bg-white px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 md:grid-cols-[1fr_.92fr]">
          <div className="text-center md:text-left">
            <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#176ee9]">For institutions</p>
            <h1 className="mt-4 text-[38px] font-bold leading-[1.12] tracking-[-0.03em] md:text-[48px]">Reliable attendance records<br />for your whole institution</h1>
            <p className="mx-auto mt-5 max-w-[540px] text-sm leading-6 text-slate-500 md:mx-0">AttendX gives administrators, lecturers and students a single, verified system for class attendance — set up around your faculties, departments and academic sessions.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <button className="flex items-center justify-center gap-2 rounded-lg bg-[#176ee9] px-5 py-3 text-xs font-bold text-white">Request onboarding <ArrowRight className="h-4 w-4" /></button>
              <button className="rounded-lg border border-slate-200 px-5 py-3 text-xs font-bold">See how it works</button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[520px] rounded-2xl border border-slate-100 bg-[#fbfcfe] p-5 shadow-[0_15px_45px_rgba(30,70,130,.08)]">
            <div className="rounded-xl bg-white p-5"><p className="text-xs font-bold">Institution setup</p><p className="absolute right-8 mt-[-17px] text-[9px] text-slate-400">3 of 4 done</p>
              <div className="mt-5 space-y-3">{[
                ["Faculties and departments", true], ["Academic session 2026/2027", true], ["Lecturers invited", true], ["Student registration opened", false],
              ].map(([text, done]) => <div key={String(text)} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 text-[10px] font-bold"><span className={`grid h-5 w-5 place-items-center rounded-full ${done ? "bg-emerald-500 text-white" : "border border-slate-300 text-slate-300"}`}>{done ? <Check className="h-3 w-3" /> : null}</span>{String(text)}</div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Who it is for</p><h2 className="mt-3 text-3xl font-bold md:text-[38px]">Designed for Nigerian tertiary education</h2></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{institutionTypes.map(([Icon, title, text]) => { const TypeIcon = Icon as typeof Landmark; return <article key={String(title)} className="rounded-xl border border-slate-100 bg-white p-6"><TypeIcon className="h-5 w-5 text-[#176ee9]" /><h3 className="mt-5 text-sm font-bold">{String(title)}</h3><p className="mt-2 text-[11px] leading-5 text-slate-500">{String(text)}</p></article>; })}</div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8 md:pb-20">
        <div className="mx-auto grid max-w-[1180px] items-start gap-10 md:grid-cols-[1fr_1fr]"><div><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Administrator controls</p><h2 className="mt-3 text-3xl font-bold md:text-[38px]">You stay in control</h2><p className="mt-4 max-w-[430px] text-sm leading-6 text-slate-500">Administrator accounts are invitation-only and created by AttendX with your institution. No one can self-register as an administrator.</p></div><div className="grid gap-3 sm:grid-cols-2">{controls.map(([Icon,title]) => { const ControlIcon = Icon as typeof Network; return <div key={String(title)} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 text-xs font-bold"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#edf5ff] text-[#176ee9]"><ControlIcon className="h-4 w-4" /></span>{String(title)}</div>; })}</div></div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#176ee9]">Getting started</p><h2 className="mt-3 text-3xl font-bold md:text-[38px]">Bringing AttendX to your institution</h2></div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{[["1","Request onboarding","Share your institution details using the form below."],["2","Configure and invite","We set up your structure and you invite lecturers."],["3","Students register","Students create accounts, complete onboarding and get verified."]].map(([num,title,text]) => <div key={num}><div className="flex items-center"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#18345e] text-xs font-bold text-white">{num}</span>{num !== "3" && <span className="h-px flex-1 border-t border-dashed border-slate-300" />}</div><h3 className="mt-4 text-sm font-bold">{title}</h3><p className="mt-2 text-[11px] leading-5 text-slate-500">{text}</p></div>)}</div>

          <div className="mt-12 grid overflow-hidden rounded-2xl border border-slate-100 bg-white md:grid-cols-[38%_62%]"><aside className="bg-[#18345e] p-7 text-white md:p-10"><p className="text-[9px] font-bold uppercase tracking-[.12em] text-blue-300">Request onboarding</p><h3 className="mt-4 text-2xl font-bold">Tell us about your institution</h3><p className="mt-4 max-w-[300px] text-xs leading-5 text-slate-300">Our team will reach out to discuss setup, timelines and how AttendX fits your attendance process.</p><div className="mt-7 space-y-4 text-xs text-slate-300"><p className="flex items-center gap-2"><Mail className="h-4 w-4" /> institutions@attendx.ng</p><p className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> Response within 2 working days</p></div></aside>
            <form className="p-6 md:p-8" onSubmit={(event) => event.preventDefault()}><div className="grid gap-5 sm:grid-cols-2"><label className="text-[10px] font-bold">Full name<div className="mt-2"><input className="w-full rounded-lg border border-slate-200 px-3 py-3 text-xs outline-none focus:border-[#176ee9]" placeholder="e.g. Dr. Anu Adedoyin" /></div></label><label className="text-[10px] font-bold">Role / title<div className="mt-2"><input className="w-full rounded-lg border border-slate-200 px-3 py-3 text-xs outline-none focus:border-[#176ee9]" placeholder="e.g. Deputy Registrar" /></div></label></div><label className="mt-5 block text-[10px] font-bold">Institution<div className="relative mt-2"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input className="w-full rounded-lg border border-slate-200 py-3 pl-9 pr-10 text-xs outline-none focus:border-[#176ee9]" placeholder="Search for your institution" /><ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /></div></label><div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="text-[10px] font-bold">Official email<div className="relative mt-2"><Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input type="email" className="w-full rounded-lg border border-slate-200 py-3 pl-9 pr-3 text-xs outline-none focus:border-[#176ee9]" placeholder="name@institution.edu.ng" /></div></label><label className="text-[10px] font-bold">Phone number<div className="relative mt-2"><Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input className="w-full rounded-lg border border-slate-200 py-3 pl-9 pr-3 text-xs outline-none focus:border-[#176ee9]" placeholder="+234 801 234 5678" /></div></label></div><label className="mt-5 block text-[10px] font-bold">Message <span className="font-normal text-slate-400">(optional)</span><textarea className="mt-2 h-24 w-full resize-none rounded-lg border border-slate-200 p-3 text-xs outline-none focus:border-[#176ee9]" placeholder="Number of students, current attendance process, preferred start date..." /></label><label className="mt-5 flex items-start gap-2 text-[9px] text-slate-600"><input type="checkbox" className="mt-0.5 accent-[#176ee9]" />I confirm I am authorized to make this enquiry on behalf of my institution.</label><button type="submit" className="mt-5 flex items-center gap-2 rounded-lg bg-[#176ee9] px-5 py-3 text-xs font-bold text-white">Submit request <ArrowRight className="h-4 w-4" /></button></form>
          </div>
        </div>
      </section>

      <footer className="bg-[#0d1b35] px-5 py-11 text-slate-300 md:px-8"><div className="mx-auto grid max-w-[1180px] gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]"><div><Logo dark /><p className="mt-5 max-w-[280px] text-xs leading-5 text-slate-400">Smarter attendance. Verified presence. For Nigerian tertiary institutions that take data seriously.</p></div>{[["Product","How It Works","Features","For institutions"],["About","Student sign up","Log in","Lecturer access","Administrator access"],["Company","About AttendX","Privacy policy","Terms of use"]].map(([title,...links]) => <div key={title}><h3 className="text-xs font-bold text-white">{title}</h3><div className="mt-4 space-y-3">{links.map(link => <p key={link} className="text-xs text-slate-400">{link}</p>)}</div></div>)}</div><div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-slate-500 sm:flex-row sm:justify-between"><p>© 2026 AttendX. All rights reserved.</p><p>Built for Nigerian tertiary institutions</p></div></footer>
    </main>
  );
}
