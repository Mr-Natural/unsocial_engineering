import type { Metadata } from "next";
import Link from "next/link";
import { PersonalSafetyChecklist } from "@/components/personal-safety-checklist";

export const metadata: Metadata = {
  title: "Safety checklist",
  description: "Five practical steps to protect the accounts and devices you rely on.",
  alternates: { canonical: "/safety-checklist" },
};

export default function SafetyChecklistPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-10">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Safety checklist</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Start with your email. Access to it can let someone reset passwords on your other accounts.
      </p>
      <PersonalSafetyChecklist />
      <p className="mt-6 text-sm text-muted">
        <a href="https://www.cyber.gov.au/publication/personal-cyber-security-handbook/core-cyber-security-tips" className="text-safe underline underline-offset-4">Australian Cyber Security Centre guidance</a>
      </p>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-safe">
        <Link href="/check" className="underline underline-offset-4">Check a suspicious message</Link>
        <Link href="/resources#act-now" className="underline underline-offset-4">I think I’ve been scammed</Link>
      </div>
    </div>
  );
}
