"use client";

import { useState } from "react";
import { Check, ChevronDown, QrCode, ArrowRight } from "lucide-react";
import Onboarding2 from "./onboarding2";

function Logo() {
  return (
    <div className="flex items-center text-[18px] font-bold tracking-tight text-white">
      <span className="mr-2 grid h-7 w-7 place-items-center rounded-lg bg-white text-[#18345e]">
        <QrCode className="h-5 w-5" strokeWidth={2.4} />
      </span>
      <span>Attend<span className="text-[#9eb9dd]">X</span></span>
    </div>
  );
}

function ProfileIcon() {
  return (
    <div className="relative grid h-[94px] w-[94px] place-items-center rounded-full bg-[#dfe9fb]">
      <svg viewBox="0 0 94 94" className="h-[82px] w-[82px]" aria-hidden="true">
        <circle cx="47" cy="47" r="41" fill="#eef3fa" />
        <circle cx="47" cy="39" r="15" fill="#9a5d3d" />
        <path d="M32 39c1-11 7-17 15-17 9 0 15 7 15 17-4-5-9-7-15-7s-11 2-15 7Z" fill="#27232f" />
        <path d="M23 84c1-22 10-33 24-33s23 11 24 33H23Z" fill="#1f71df" />
        <path d="M38 47c2 7 16 7 18 0v6c-4 5-14 5-18 0v-6Z" fill="#a76848" />
      </svg>
    </div>
  );
}

function ReviewField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options?: string[];
}) {
  return (
    <div className="relative rounded-lg border border-slate-200 bg-white px-4 py-[11px] shadow-[0_1px_2px_rgba(15,35,70,.02)]">
      <label className="block text-[12px] font-medium leading-none text-slate-500">{label}</label>
      {options ? (
        <div className="relative mt-[7px]">
          <select
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="w-full appearance-none bg-transparent pr-7 text-[17px] font-bold leading-[24px] text-[#17243a] outline-none"
          >
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" strokeWidth={2.5} />
        </div>
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-[7px] w-full border-0 bg-transparent p-0 text-[17px] font-bold leading-[24px] text-[#17243a] outline-none"
        />
      )}
    </div>
  );
}

export default function Onboarding() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [details, setDetails] = useState({
    name: "Adaeze Chioma Okafor",
    matriculation: "CSC/2021/045",
    institution: "UNN, Nsukka",
    department: "Computer Science",
  });

  if (showDashboard) {
    return <Onboarding2 onPrevious={() => setShowDashboard(false)} details={details} />;
  }

  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#17243a]">
      <header className="h-[152px] bg-[#18345e]">
        <div className="mx-auto max-w-[980px] px-6 pt-[24px] md:px-8">
          <Logo />
          <p className="mt-[22px] text-[10px] font-bold uppercase tracking-[.08em] text-white/95">
            Final step · Review your details
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-[980px] px-6 pb-10 md:-mt-0 md:px-8">
        <div className="mx-auto grid max-w-[800px] gap-10 pt-[142px] md:grid-cols-[180px_470px] md:items-start md:justify-center md:gap-[54px] md:pt-0">
          <div className="mx-auto flex flex-col items-center text-center md:-mt-[120px] md:min-h-[390px] md:pt-[124px]">
            <ProfileIcon />
            <h1 className="mt-[16px] text-[20px] font-bold leading-tight text-[#18345e]">
              Review your profile
            </h1>
            <p className="mt-[8px] max-w-[240px] text-[12px] leading-[19px] text-slate-500">
              Check your student details before continuing to your portal.
            </p>
            <span className="mt-[20px] grid h-[70px] w-[70px] place-items-center rounded-full bg-[#31bfb9] text-white shadow-[0_10px_24px_rgba(49,191,185,.20)]">
              <Check className="h-10 w-10" strokeWidth={3} />
            </span>
          </div>

          <div className="md:-mt-[68px]">
            <div className="rounded-[12px] bg-white p-[16px] shadow-[0_16px_38px_rgba(30,60,100,.11)]">
              <div className="space-y-[12px]">
                <ReviewField label="Full name" value={details.name} onChange={(name) => setDetails((current) => ({ ...current, name }))} />
                <ReviewField label="Matriculation number" value={details.matriculation} onChange={(matriculation) => setDetails((current) => ({ ...current, matriculation }))} />
                <ReviewField label="Institution" value={details.institution} onChange={(institution) => setDetails((current) => ({ ...current, institution }))} options={["UNN, Nsukka", "UNILAG, Lagos", "UNIBEN, Benin City", "UI, Ibadan"]} />
                <ReviewField label="Department" value={details.department} onChange={(department) => setDetails((current) => ({ ...current, department }))} options={["Computer Science", "Information Technology", "Software Engineering", "Computer Engineering"]} />
              </div>
            </div>

            <div className="mt-[20px] rounded-[10px] bg-[#e7ebf1] px-[16px] py-[18px] text-[13px] leading-[21px] text-[#27364e]">
              Use your institution&apos;s official details. Changes to your matriculation number or department may need review.
            </div>

            <button
              type="button"
              onClick={() => setShowDashboard(true)}
              className="mt-[20px] flex h-[64px] w-full items-center justify-center gap-[12px] rounded-[8px] bg-[#176ee9] text-[16px] font-bold text-white shadow-[0_10px_22px_rgba(23,110,233,.14)] transition hover:bg-[#1164d8]"
            >
              Confirm details
              <ArrowRight className="h-[20px] w-[20px]" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
