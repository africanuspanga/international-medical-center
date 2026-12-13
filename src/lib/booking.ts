"use server";

import { randomInt } from "node:crypto";
import { Resend } from "resend";
import { getClinics, getDoctors, getSite } from "@/lib/cms/content";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate, slotsFor, toLabel } from "@/lib/slots";

export type BookingInput = {
  clinic: string;
  doctor?: string;
  visitType?: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  consent?: boolean;
  /** Honeypot — real visitors never fill it. */
  website?: string;
};

export type BookingResult =
  | { ok: true; reference: string; clinic: string; doctor: string; date: string; time: string }
  | { ok: false; error: string; field?: keyof BookingInput };

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

// Unambiguous characters for a reference people read out over the phone.
const REF_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const makeReference = () => `ICM-${Array.from({ length: 6 }, () => REF_CHARS[randomInt(REF_CHARS.length)]).join("")}`;

export async function requestAppointment(input: BookingInput): Promise<BookingResult> {
  const site = await getSite();
  const fallbackMsg = `Please call or WhatsApp us on ${site.phone} and we’ll book you in.`;

  // Bots fill the hidden field: pretend success, store nothing.
  if (clip(input.website, 200)) return { ok: true, reference: makeReference(), clinic: "", doctor: "", date: "", time: "" };

  const name = clip(input.name, 120);
  const phone = clip(input.phone, 40);
  const email = clip(input.email, 160).toLowerCase();
  const notes = clip(input.notes, 1000);
  const visitType = ["New visit", "Follow-up", "Second opinion"].includes(clip(input.visitType, 40)) ? clip(input.visitType, 40) : "New visit";

  const clinic = (await getClinics()).find((c) => c.slug === clip(input.clinic, 120));
  if (!clinic) return { ok: false, error: "Please choose a clinic.", field: "clinic" };

  let doctorName = "Any available specialist";
  const doctorSlug = clip(input.doctor, 120);
  if (doctorSlug) {
    const doctor = (await getDoctors()).find((d) => d.slug === doctorSlug && d.clinicSlug === clinic.slug);
    if (!doctor) return { ok: false, error: "Please choose a doctor from this clinic.", field: "doctor" };
    doctorName = doctor.name;
  }

  const date = clip(input.date, 10);
  const time = clip(input.time, 5);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: "Please choose a date.", field: "date" };
  if (!slotsFor(date, site.hours).some((s) => s.value === time)) {
    return { ok: false, error: "That time is no longer available — please pick another slot.", field: "time" };
  }

  if (name.length < 2) return { ok: false, error: "Please enter your full name.", field: "name" };
  if (phone.replace(/\D/g, "").length < 9) return { ok: false, error: "Please enter a phone number we can reach you on.", field: "phone" };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "That email address doesn’t look right.", field: "email" };
  if (!input.consent) return { ok: false, error: "Please agree to be contacted about your appointment.", field: "consent" };

  if (!isSupabaseConfigured) {
    console.error("[booking] Supabase is not configured — booking not saved.");
    return { ok: false, error: `Online booking is temporarily unavailable. ${fallbackMsg}` };
  }

  const reference = makeReference();
  const timeLabel = toLabel(Number(time.slice(0, 2)) * 60 + Number(time.slice(3)));
  const dateLabel = formatDate(date);

  const { error } = await createPublicClient()
    .from("submissions")
    .insert({
      form: "appointment",
      name,
      phone,
      email: email || null,
      message: notes || null,
      data: {
        reference,
        clinic: clinic.name,
        clinic_slug: clinic.slug,
        doctor: doctorName,
        visit_type: visitType,
        preferred_date: dateLabel,
        preferred_time: timeLabel,
        date_iso: date,
      },
    });

  if (error) {
    console.error("[booking] insert failed:", error.message);
    return { ok: false, error: `We couldn’t send your request. ${fallbackMsg}` };
  }

  await sendEmails({ site, reference, name, phone, email, notes, visitType, clinic: clinic.name, doctor: doctorName, dateLabel, timeLabel });

  return { ok: true, reference, clinic: clinic.name, doctor: doctorName, date: dateLabel, time: timeLabel };
}

type Site = Awaited<ReturnType<typeof getSite>>;

async function sendEmails(b: {
  site: Site;
  reference: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  visitType: string;
  clinic: string;
  doctor: string;
  dateLabel: string;
  timeLabel: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const resend = new Resend(key);
  // Use a verified sending domain in production (RESEND_FROM); Resend's test
  // sender can only deliver to the account owner's address.
  const from = process.env.RESEND_FROM || "International Medical Center <onboarding@resend.dev>";
  const to = (b.site.bookingNotifyEmail || process.env.BOOKING_NOTIFY_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const rows: [string, string][] = [
    ["Reference", b.reference],
    ["Patient", b.name],
    ["Phone", b.phone],
    ["Email", b.email || "—"],
    ["Clinic", b.clinic],
    ["Doctor", b.doctor],
    ["Visit", b.visitType],
    ["Preferred date", b.dateLabel],
    ["Preferred time", b.timeLabel],
    ["Notes", b.notes || "—"],
  ];
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #eef0f5;color:#64708a;font-size:13px;width:38%">${esc(k)}</td><td style="padding:10px 12px;border-bottom:1px solid #eef0f5;color:#1f2a52;font-size:14px;white-space:pre-line">${esc(v)}</td></tr>`
    )
    .join("");
  const shell = (title: string, intro: string, extra = "") => `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e6e9f2;border-radius:14px;overflow:hidden">
      <div style="background:#1f2a52;padding:22px 24px"><p style="margin:0;color:#fff;font-size:18px;font-weight:bold">${esc(title)}</p>
      <p style="margin:6px 0 0;color:#c9d0e6;font-size:13px">International Medical Center · An American Healthcare Institution</p></div>
      <div style="padding:20px 24px"><p style="color:#1f2a52;font-size:15px;line-height:1.5;margin:0 0 14px">${intro}</p>
      <table style="width:100%;border-collapse:collapse">${table}</table>${extra}</div>
    </div>`;

  const jobs: Promise<unknown>[] = [];
  if (to.length) {
    jobs.push(
      resend.emails.send({
        from,
        to,
        replyTo: b.email || undefined,
        subject: `New appointment request · ${b.clinic} · ${b.dateLabel} ${b.timeLabel} (${b.reference})`,
        html: shell("New appointment request", "A patient has requested an appointment on the website. Please confirm it with them by phone or WhatsApp, then mark it in the admin inbox."),
      })
    );
  }
  if (b.email && process.env.RESEND_FROM) {
    jobs.push(
      resend.emails.send({
        from,
        to: [b.email],
        subject: `We’ve received your appointment request (${b.reference})`,
        html: shell(
          "Appointment request received",
          `Dear ${esc(b.name)}, thank you for choosing International Medical Center. Our team will contact you shortly to confirm your appointment.`,
          `<p style="color:#64708a;font-size:13px;line-height:1.5;margin:16px 0 0">Need to change something? Call or WhatsApp us on ${esc(b.site.phone)} and quote your reference.<br>${esc(b.site.address).replace(/\n/g, "<br>")}</p>`
        ),
      })
    );
  }
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("[booking] email failed:", r.reason);
}
