import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleCheck,
  Grid2X2,
  Smartphone,
  UserRound,
  BookOpen,
  QrCode,
} from "lucide-react";

const Logo = ({ dark = false }: { dark?: boolean }) => (
  <Link href="/" className="flex items-center gap-2 font-bold">
    <span className={`grid h-8 w-8 place-items-center rounded-lg ${dark ? "bg-[#e9f2ff] text-[#18345e]" : "bg-[#10213d] text-white"}`}>
      <Grid2X2 className="h-5 w-5" strokeWidth={2.5} />
    </span>
    <span className={dark ? "text-white" : "text-[#10213d]"}>Attend<span className="text-[#176ee9]">X</span></span>
  </Link>
);

function Header() {
  return (
    <header className="border-b border-slate-100 bg-white">
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 md:px-8">
        <Logo />
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="/how-it-works" className="relative py-6 text-[#176ee9] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#176ee9]">How It Works</Link>
          <Link href="/features" className="hover:text-[#176ee9]">Features</Link>
          <Link href="/institutions" className="hover:text-[#176ee9]">Institutions</Link>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <button className="px-4 py-2 text-sm font-semibold text-[#10213d]">Log in</button>
          <button className="rounded-lg bg-[#176ee9] px-5 py-2.5 text-sm font-semibold text-white">Get Started</button>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  const columns = [
    ["Product", "How It Works", "Features", "For institutions"],
    ["About", "Student sign up", "Log in", "Lecturer access", "Administrator access"],
    ["Company", "About AttendX", "Privacy policy", "Terms of use"],
  ];

  return (
    <footer className="bg-[#0d1b35] px-5 py-11 text-slate-300 md:px-8">
      <div className="mx-auto grid max-w-[1180px] gap-10 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div><Logo dark /><p className="mt-5 max-w-[280px] text-xs leading-5 text-slate-400">Smarter attendance. Verified presence. For Nigerian tertiary institutions that take data seriously.</p></div>
        {columns.map(([title, ...links]) => (
          <div key={title}><h3 className="text-xs font-bold text-white">{title}</h3><div className="mt-4 space-y-3">{links.map(link => <p key={link} className="text-xs text-slate-400">{link}</p>)}</div></div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/10 pt-6 text-[10px] text-slate-500 sm:flex-row sm:justify-between"><p>© 2026 AttendX. All rights reserved.</p><p>Built for Nigerian tertiary institutions</p></div>
    </footer>
  );
}

const bullet = (text: string) => (
  <li className="flex items-center gap-2 text-xs text-slate-600" key={text}><Check className="h-3.5 w-3.5 text-[#176ee9]" strokeWidth={2.5} />{text}</li>
);

export default function HowItWorks() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#10213d]">
      <Header />

      <section className="bg-white px-5 pb-10 pt-12 text-center md:px-8 md:pt-16">
        <div className="mx-auto max-w-[720px]">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#176ee9]">How It Works</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight md:text-[42px]">How AttendX verifies presence</h1>
          <p className="mx-auto mt-4 max-w-[580px] text-sm leading-6 text-slate-500">A secure check-in that takes students less than a minute and gives lecturers a record they can trust.</p>
        </div>
      </section>

      <section className="px-5 pb-14 pt-12 md:px-8">
        <div className="mx-auto max-w-[1180px] space-y-5">
          <article className="grid min-h-[280px] items-center gap-8 overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_10px_35px_rgba(20,50,90,.04)] md:grid-cols-[1fr_1fr] md:p-10">
            <div>
              <span className="mb-5 inline-block rounded-full bg-blue-50 px-3 py-1.5 text-[9px] font-bold text-[#176ee9]">Step 1 - Lecturer</span>
              <h2 className="text-2xl font-bold md:text-[28px]">Lecturer generates a QR code</h2>
              <p className="mt-4 max-w-[480px] text-sm leading-6 text-slate-500">The lecturer opens a class session and AttendX generates a time-limited QR code for that course.</p>
              <ul className="mt-5 space-y-3">{bullet("Choose the course, venue and session length")}{bullet("QR code is unique to that session")}{bullet("Code self-destructs to prevent sharing")}</ul>
            </div>
            <div className="rounded-xl border border-slate-100 bg-[#f7f9fc] p-5">
              <p className="text-xs font-bold">Start a class session</p>
              <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_150px]">
                <div className="space-y-3"><div><label className="text-[9px] text-slate-400">Course</label><div className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs">CSC 301 - Data Structures</div></div><div><label className="text-[9px] text-slate-400">Venue</label><div className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs">Lecture Theatre 2</div></div><div><label className="text-[9px] text-slate-400">Duration</label><div className="mt-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs">2 hours</div></div><button className="flex w-full items-center justify-center gap-2 rounded-md bg-[#176ee9] py-2.5 text-xs font-bold text-white"><QrCode className="h-4 w-4" />Generate QR code</button></div>
                <div className="mx-auto text-center"><div className="grid h-[150px] w-[150px] place-items-center rounded-lg bg-white shadow-sm"><div className="grid h-[112px] w-[112px] place-items-center rounded-md bg-[linear-gradient(90deg,#10213d_12%,transparent_12%)] [background-size:16px_16px] ring-8 ring-[#10213d]"><div className="h-8 w-8 rounded-md border-4 border-white bg-[#10213d]" /></div></div><p className="mt-2 text-[8px] text-slate-400">Refreshes every 30 seconds</p></div>
              </div>
            </div>
          </article>

          <article className="grid min-h-[280px] items-center gap-8 overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_10px_35px_rgba(20,50,90,.04)] md:grid-cols-[1fr_1fr] md:p-10">
            <div className="order-2 md:order-1">
              <div className="mx-auto max-w-[360px] overflow-hidden rounded-xl border-[7px] border-[#10213d] bg-[#1d4d91] p-5 shadow-xl"><div className="rounded-lg border border-blue-300/40 bg-[#173761] p-5"><QrCode className="mx-auto h-32 w-32 text-slate-100" strokeWidth={1.15} /><p className="mt-4 text-center text-[9px] text-slate-300">Align the QR code within the frame</p></div></div>
            </div>
            <div className="order-1 md:order-2"><span className="mb-5 inline-block rounded-full bg-blue-50 px-3 py-1.5 text-[9px] font-bold text-[#176ee9]">Step 2 - Student</span><h2 className="text-2xl font-bold md:text-[28px]">Student scans the QR code</h2><p className="mt-4 max-w-[480px] text-sm leading-6 text-slate-500">Students in the room scan the code with their phone from the AttendX student portal.</p><ul className="mt-5 space-y-3">{bullet("Open the AttendX student portal")}{bullet("Scan with the phone camera")}{bullet("Works on any modern smartphone")}</ul></div>
          </article>

          <article className="grid min-h-[280px] items-center gap-8 overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_10px_35px_rgba(20,50,90,.04)] md:grid-cols-[1fr_1fr] md:p-10">
            <div><span className="mb-5 inline-block rounded-full bg-blue-50 px-3 py-1.5 text-[9px] font-bold text-[#176ee9]">Step 3 - Student</span><h2 className="text-2xl font-bold md:text-[28px]">Course selection and live selfie</h2><p className="mt-4 max-w-[480px] text-sm leading-6 text-slate-500">The student confirms the course and captures a live selfie for identity verification.</p><ul className="mt-5 space-y-3">{bullet("Only registered courses are listed")}{bullet("Live selfie, not an uploaded photo")}{bullet("Matches against the verified profile")}</ul></div>
            <div className="grid rounded-xl border border-slate-100 bg-[#f7f9fc] p-4 sm:grid-cols-[1fr_150px]">
              <div><p className="text-xs font-bold">Confirm your course</p><div className="mt-3 space-y-2">{[["CSC 301", "Data Structures", true],["CSC 305", "Operating Systems", false],["MTH 301", "Applied Analysis", false]].map(([code,name,selected]) => <div key={String(code)} className={`flex items-center justify-between rounded-lg border bg-white p-3 ${selected ? "border-[#176ee9]" : "border-slate-200"}`}><div><p className="text-[11px] font-bold">{String(code)}</p><p className="text-[8px] text-slate-400">{String(name)}</p></div><span className={`grid h-4 w-4 place-items-center rounded-full border ${selected ? "border-[#176ee9] bg-[#176ee9] text-white" : "border-slate-300"}`}>{selected && <Check className="h-3 w-3" />}</span></div>)}</div></div>
              <div className="mx-auto mt-4 h-[210px] w-[150px] overflow-hidden rounded-lg bg-[#1b3b67] sm:ml-4 sm:mt-0"><div className="mt-4 h-[170px] border-y border-dashed border-slate-400/40"><div className="mx-auto mt-3 h-32 w-24 rounded-[50%] bg-[#b4a7a0] opacity-90" /></div></div>
            </div>
          </article>

          <article className="grid min-h-[280px] items-center gap-8 overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_10px_35px_rgba(20,50,90,.04)] md:grid-cols-[1fr_1fr] md:p-10">
            <div className="mx-auto w-full max-w-[380px] rounded-xl border border-slate-100 bg-white p-7 text-center shadow-sm"><CircleCheck className="mx-auto h-12 w-12 rounded-full bg-emerald-500 p-3 text-white" /><h3 className="mt-4 text-sm font-bold">Attendance recorded</h3><p className="mt-1 text-[9px] text-slate-400">CSC 301 · 10:07 AM</p><div className="mt-6 grid grid-cols-3 gap-3 text-left">{[["QR code", "Valid"],["Course","CSC 301"],["Status","Verified"]].map(([label,value]) => <div key={label} className="rounded-lg bg-slate-50 px-3 py-2"><p className="text-[8px] text-slate-400">{label}</p><p className="mt-1 text-[9px] font-bold">{value}</p></div>)}</div></div>
            <div><span className="mb-5 inline-block rounded-full bg-blue-50 px-3 py-1.5 text-[9px] font-bold text-[#176ee9]">Step 4 - Student</span><h2 className="text-2xl font-bold md:text-[28px]">Attendance is recorded</h2><p className="mt-4 max-w-[480px] text-sm leading-6 text-slate-500">The verified check-in is saved instantly and ready for review with a complete, trusted record.</p><ul className="mt-5 space-y-3">{bullet("Timestamped and securely stored")}{bullet("Visible to the lecturer in real time")}{bullet("Included in digital reports")}</ul></div>
          </article>

          <div className="mt-10 grid gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_10px_35px_rgba(20,50,90,.04)] md:grid-cols-[1fr_auto] md:p-8">
            <div><h3 className="text-xl font-bold">Before your first check-in</h3><p className="mt-2 text-xs text-slate-500">Students need these in place to record attendance.</p></div>
            <div className="grid grid-cols-2 gap-3 md:col-span-2 lg:grid-cols-4">{[[UserRound,"An AttendX account","Register with your matriculation number"],[CircleCheck,"A verified profile","Complete or board an institution profile"],[Smartphone,"A camera phone","Any modern smartphone with a browser"],[BookOpen,"Registered courses","Courses provided by your institution"]].map(([Icon, title, text]) => {const ItemIcon = Icon as typeof UserRound; return <div key={String(title)} className="rounded-xl p-3"><ItemIcon className="h-5 w-5 text-[#176ee9]" /><h4 className="mt-4 text-xs font-bold">{String(title)}</h4><p className="mt-2 text-[10px] leading-4 text-slate-500">{String(text)}</p></div>;})}</div>
          </div>

          <div className="mt-10 rounded-2xl bg-[#18345e] px-6 py-12 text-center text-white md:py-14">
            <p className="text-[9px] font-bold text-blue-300">✦ Get started today</p><h2 className="mt-4 text-3xl font-bold">Ready to retire the paper register?</h2><p className="mx-auto mt-3 max-w-[500px] text-xs leading-5 text-slate-300">Create your student account in minutes, or talk to us about bringing AttendX to your institution.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><button className="rounded-lg bg-white px-6 py-3 text-xs font-bold text-[#18345e]">Get Started <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></button><button className="rounded-lg border border-white/30 px-6 py-3 text-xs font-bold">Bring AttendX to my institution</button></div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
