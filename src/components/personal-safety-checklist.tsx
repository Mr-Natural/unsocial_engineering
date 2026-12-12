"use client";

import { useState } from "react";

const items = [
  ["Secure your email and banking logins.", "Use a passkey where available. Use a password manager to create a different long password for each account that needs one."],
  ["Turn on two-step verification.", "Check the security settings for each account. Decline sign-in prompts you didn’t initiate and keep one-time codes private."],
  ["Check your recovery options.", "Make sure the phone number and recovery email are still yours. Store backup codes somewhere safe."],
  ["Switch on automatic updates.", "Check your phone, computer, browser and apps."],
  ["Save trusted contact details.", "Keep your bank’s official contact details and your usual IT help desk number somewhere you can find them."],
] as const;

export function PersonalSafetyChecklist() {
  const [completed, setCompleted] = useState<string[]>([]);
  return (
    <div className="mt-7">
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
        {items.map(([title, detail]) => (
          <li key={title}>
            <label className="flex cursor-pointer items-start gap-4 p-4 sm:p-5">
              <input
                type="checkbox"
                checked={completed.includes(title)}
                className="mt-1 size-5 shrink-0 accent-safe"
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  setCompleted(current => checked ? [...current, title] : current.filter(item => item !== title));
                }}
              />
              <span><strong className="block">{title}</strong><span className="mt-1 block text-sm leading-relaxed text-muted">{detail}</span></span>
            </label>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-4 text-sm font-semibold text-safe">{completed.length} of {items.length} complete</p>
      <p className="mt-1 text-sm text-muted">Your selections reset when you leave this page.</p>
    </div>
  );
}
