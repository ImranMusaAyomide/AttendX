"use client";

import {
  Bell,
  ChevronDown,
  House,
  BookOpen,
  History,
  BellRing,
  ScanLine,
  LockKeyhole,
  LifeBuoy,
  Sparkles,
  CircleCheck,
  QrCode,
  ArrowLeft,
} from "lucide-react";

function Logo() {
  return (
    <div className="flex items-center text-[16px] font-bold tracking-tight text-[#18345e]">
      <span className="mr-2 grid h-[31px] w-[31px] place-items-center rounded-lg bg-[#18345e] text-white">
        <QrCode className="h-[20px] w-[20px]" strokeWidth={2.1} />
      </span>
      <span>Attend<span className="text-[#176ee9]">X</span></span>
    </div>
  );
}

function TinyAvatar({ large = false }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full bg-[#e7edf6] ${large ? "h-[74px] w-[74px]" : "h-[31px] w-[31px]"}`}>
      <svg viewBox="0 0 74 74" className={large ? "h-[68px] w-[68px]" : "h-[29px] w-[29px]"} aria-hidden="true">
        <circle cx="37" cy="37" r="34" fill="#eef3f8" />
        <circle cx="37" cy="31" r="12" fill="#9a5d3d" />
        <path d="M25 31c1-9 6-14 12-14 7 0 12 6 12 14-3-4-7-5-12-5s-9 2-12 5Z" fill="#2b2630" />
        <path d="M18 69c1-18 8-27 19-27s18 9 19 27H18Z" fill="#176ee9" />
      </svg>
    </span>
  );
}

export default function Onboarding2({ onPrevious, details }) {
  const profile = details ?? {
    name: "Adaeze Chioma Okafor",
    matriculation: "CSC/2021/045",
    institution: "UNN, Nsukka",
    department: "Computer Science",
  };
  const firstName = profile.name.trim().split(/\s+/)[0] || "Student";
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "ST";

  const navItems = [
    [House, "Dashboard", true],
    [BookOpen, "My courses", false],
    [History, "Attendance history", false],
    [BellRing, "Notifications", false],
  ];

  const cards = [
    {
      icon: ScanLine,
      title: "Scan attendance QR",
      text: "Check-in to a class session with a scan and a selfie.",
    },
    {
      icon: BookOpen,
      title: "My courses",
      text: "See the courses you are registered for this session.",
    },
    {
      icon: History,
      title: "Attendance history",
      text: "Review your check-ins for every course.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#18345e]">
      <header className="h-[54px] border-b border-slate-200 bg-white">
        <div className="flex h-full items-center justify-between px-6">
          <Logo />
          <div className="flex items-center gap-[20px]">
            <button className="hidden rounded-[7px] bg-[#edf4ff] px-[13px] py-[8px] text-[11px] font-bold text-[#176ee9] sm:block">Home</button>
            <button aria-label="Notifications" className="relative grid h-8 w-8 place-items-center text-slate-600">
              <Bell className="h-[17px] w-[17px]" />
              <span className="absolute right-[5px] top-[4px] h-[6px] w-[6px] rounded-full border border-white bg-red-500" />
            </button>
            <button aria-label="Profile menu" className="flex items-center gap-[8px]">
              <TinyAvatar />
              <ChevronDown className="h-[13px] w-[13px] text-slate-500" />
            </button>
          </div>
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-54px)] grid-cols-1 lg:grid-cols-[208px_1fr]">
        <aside className="hidden border-r border-slate-200 bg-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="px-[24px] pt-[96px] text-[8px] font-bold uppercase tracking-[.08em] text-slate-500">Student portal</p>
            <nav className="mt-[10px] space-y-[2px] px-[12px]">
              {navItems.map(([Icon, label, active]) => (
                <button key={label} className={`flex h-[38px] w-full items-center gap-[10px] rounded-[6px] px-[12px] text-left text-[11px] font-medium ${active ? "bg-[#edf4ff] text-[#176ee9]" : "text-slate-600"}`}>
                  <Icon className="h-[16px] w-[16px]" strokeWidth={1.8} />
                  {label}
                </button>
              ))}
            </nav>

            <button className="mx-[24px] mt-[24px] rounded-[6px] border border-slate-200 px-[10px] py-[8px] text-left text-[10px] text-slate-400">
              <span className="flex items-center gap-[7px] font-bold text-slate-600"><LifeBuoy className="h-[14px] w-[14px] text-[#176ee9]" />Need a hand?</span>
              <span className="mt-[6px] block leading-[16px]">Having trouble checking in?<br />Contact student support</span>
            </button>
          </div>

          <div className="border-t border-slate-200 px-[24px] py-[18px]">
            <div className="flex items-center gap-[10px]">
              <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#e7edf6] text-[9px] font-bold">{initials}</span>
              <div>
                <p className="text-[10px] font-bold">{profile.name}</p>
                <p className="mt-[2px] text-[9px] text-slate-400">300 level · {profile.department}</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="px-5 py-5 md:px-[26px] lg:px-[24px]">
          <button onClick={onPrevious} className="mb-4 flex items-center gap-2 text-[11px] font-bold text-[#176ee9] lg:hidden">
            <ArrowLeft className="h-4 w-4" /> Previous
          </button>

          <div className="mx-auto max-w-[920px] pt-[22px]">
            <div className="pl-[1px]">
              <h1 className="text-[24px] font-bold tracking-[-.02em] text-[#18345e]">Good morning, {firstName}</h1>
              <p className="mt-[3px] text-[11px] text-slate-500">Tuesday, 1 December 2026 · 2026/2027 session</p>
            </div>

            <div className="mt-[26px] rounded-[10px] border border-slate-200 bg-white px-[20px] py-[14px] shadow-[0_3px_12px_rgba(30,60,100,.05)]">
              <div className="flex items-center gap-[18px]">
                <TinyAvatar large />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold">{profile.name}</p>
                  <p className="mt-[5px] truncate text-[10px] text-slate-500">{profile.matriculation} · {profile.department} · 300 Level</p>
                  <p className="mt-[4px] text-[10px] text-slate-500">{profile.institution}</p>
                </div>
                <div className="hidden shrink-0 text-right sm:block">
                  <span className="inline-flex items-center gap-[5px] rounded-full bg-emerald-50 px-[8px] py-[5px] text-[9px] font-bold text-emerald-600"><CircleCheck className="h-[12px] w-[12px]" />Verified</span>
                  <button className="mt-[12px] block rounded-[7px] border border-slate-200 px-[10px] py-[7px] text-[9px] font-bold">View profile</button>
                </div>
              </div>
            </div>

            <div className="mt-[18px] flex items-center gap-[12px] rounded-[8px] bg-[#edf4ff] px-[16px] py-[11px] text-[11px] text-[#304461]">
              <Sparkles className="h-[18px] w-[18px] shrink-0 text-[#176ee9]" />
              <p><b>More coming soon.</b> QR check-in, your courses and attendance history arrive in the next release.</p>
            </div>

            <div className="mt-[20px] grid gap-[14px] md:grid-cols-3">
              {cards.map(({ icon: Icon, title, text }) => (
                <article key={title} className="relative min-h-[176px] rounded-[10px] border border-slate-200 bg-white p-[18px]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-[34px] w-[34px] place-items-center rounded-[8px] bg-[#edf4ff] text-[#18345e]"><Icon className="h-[17px] w-[17px]" strokeWidth={1.8} /></span>
                    <span className="flex items-center gap-[5px] text-[8px] text-slate-500"><LockKeyhole className="h-[9px] w-[9px]" />Coming soon</span>
                  </div>
                  <h2 className="mt-[27px] text-[15px] font-bold">{title}</h2>
                  <p className="mt-[8px] max-w-[250px] text-[11px] leading-[16px] text-slate-500">{text}</p>
                </article>
              ))}
            </div>

            <div className="mt-[24px] flex items-center justify-between rounded-[10px] border border-slate-200 bg-white px-[16px] py-[14px]">
              <div className="flex items-center gap-[14px]">
                <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ecf7f6] text-[#168b83]"><LifeBuoy className="h-[18px] w-[18px]" /></span>
                <div>
                  <p className="text-[12px] font-bold">Need to update your details?</p>
                  <p className="mt-[4px] text-[9px] text-slate-500">Changes to your matriculation number or department need re-verification by your institution.</p>
                </div>
              </div>
              <button className="ml-4 hidden shrink-0 rounded-[7px] border border-slate-200 px-[12px] py-[9px] text-[9px] font-bold sm:block">Contact support</button>
            </div>

            {onPrevious && (
              <button onClick={onPrevious} className="mt-5 hidden items-center gap-2 text-[11px] font-bold text-[#176ee9] lg:flex">
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
