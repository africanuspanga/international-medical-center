"use client";

import { useState, useTransition } from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { submitContact } from "@/lib/cms/submit";

const TOPICS = ["General enquiry", "Appointments", "Lab results", "Insurance & payment", "Feedback"];

export function ContactForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries()) as Record<string, string>;
    setError("");
    startTransition(async () => {
      try {
        const res = await submitContact(payload);
        if (res.ok) setSent(true);
        else setError(res.error);
      } catch {
        setError("We couldn’t send your message. Please call or WhatsApp us instead.");
      }
    });
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-7 w-7" aria-hidden="true" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 text-xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted">Thank you for getting in touch. Our team will get back to you during opening hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className="label">Full name</label>
        <input id="c-name" name="name" className="input" autoComplete="name" required minLength={2} />
      </div>
      <div>
        <label htmlFor="c-phone" className="label">Phone / WhatsApp</label>
        <input id="c-phone" name="phone" type="tel" inputMode="tel" className="input" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="c-email" className="label">
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="c-email" name="email" type="email" className="input" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="c-topic" className="label">Topic</label>
        <select id="c-topic" name="topic" className="input" defaultValue={TOPICS[0]}>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="label">Message</label>
        <textarea id="c-message" name="message" rows={5} className="input min-h-32 py-3" required minLength={5} maxLength={3000} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 sm:col-span-2">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-xs text-muted">Please don’t include detailed medical information. For emergencies call 112.</p>
        <button type="submit" disabled={pending} className="btn-primary min-w-40 disabled:opacity-70">
          {pending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
