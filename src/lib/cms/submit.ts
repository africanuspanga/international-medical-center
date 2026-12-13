"use server";

import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type SubmitResult = { ok: true } | { ok: false; error: string };

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

/**
 * Saves a contact-form message to the admin inbox.
 * Anyone may insert; only admins can read (enforced by row-level security).
 * Appointments go through requestAppointment() in lib/booking.ts, which validates slots.
 */
export async function submitContact(payload: { name?: string; phone?: string; email?: string; topic?: string; message?: string; website?: string }): Promise<SubmitResult> {
  // Honeypot: real visitors never fill the hidden "website" field.
  if (clip(payload.website, 200)) return { ok: true };

  const name = clip(payload.name, 120);
  const phone = clip(payload.phone, 40);
  const email = clip(payload.email, 160).toLowerCase();
  const message = clip(payload.message, 3000);
  const topic = clip(payload.topic, 80);

  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!phone && !email) return { ok: false, error: "Please enter a phone number or email so we can reach you." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "That email address doesn’t look right." };
  if (message.length < 5) return { ok: false, error: "Please write a short message." };
  if (!isSupabaseConfigured) return { ok: false, error: "Messages can’t be sent right now. Please call or WhatsApp us instead." };

  const { error } = await createPublicClient()
    .from("submissions")
    .insert({ form: "contact", name, phone: phone || null, email: email || null, message, data: topic ? { topic } : {} });

  if (error) {
    console.error("[contact] insert failed:", error.message);
    return { ok: false, error: "We couldn’t send your message. Please call or WhatsApp us instead." };
  }
  return { ok: true };
}
