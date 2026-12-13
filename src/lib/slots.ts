// Appointment slots, derived from the opening hours in Settings.
// Pure functions shared by the booking form (browser) and the
// server action, so both always agree on what can be booked.

export const TIME_ZONE = "Africa/Dar_es_Salaam";
export const SLOT_MINUTES = 30;
export const BOOKING_WINDOW_DAYS = 60;

export type Hours = { weekday: string; saturday: string; sunday: string };

/** "8:30 AM – 5:30 PM" → [510, 1050] minutes; null when closed/unparseable. */
export function parseHours(text: string): [number, number] | null {
  const times = [...text.matchAll(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/gi)];
  if (times.length < 2) return null;
  const toMin = (m: RegExpMatchArray, fallbackPm: boolean) => {
    let h = Number(m[1]) % 24;
    const min = Number(m[2] ?? 0);
    const ap = m[3]?.toLowerCase();
    if (ap === "pm" && h < 12) h += 12;
    if (ap === "am" && h === 12) h = 0;
    if (!ap && fallbackPm && h < 8) h += 12; // "8:30 – 5:30" → 5:30 PM
    return h * 60 + min;
  };
  const open = toMin(times[0], false);
  const close = toMin(times[1], true);
  return close > open ? [open, close] : null;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const toLabel = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
};
export const toValue = (min: number) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;

/** Day of week (0 = Sunday) for a YYYY-MM-DD date. */
export const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

export function hoursFor(iso: string, hours: Hours) {
  const d = weekday(iso);
  return parseHours(d === 0 ? hours.sunday : d === 6 ? hours.saturday : hours.weekday);
}

/** Today in Dar es Salaam as YYYY-MM-DD plus minutes since midnight. */
export function nowInClinic(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Bookable slots for a date (empty when closed or already past). */
export function slotsFor(iso: string, hours: Hours, now = nowInClinic()) {
  const range = hoursFor(iso, hours);
  if (!range) return [];
  const [open, close] = range;
  // Same-day bookings need at least 2 hours' notice.
  const earliest = iso === now.date ? now.minutes + 120 : 0;
  const out: { value: string; label: string; period: "Morning" | "Afternoon" }[] = [];
  for (let t = open; t + SLOT_MINUTES <= close; t += SLOT_MINUTES) {
    if (t < earliest) continue;
    out.push({ value: toValue(t), label: toLabel(t), period: t < 12 * 60 ? "Morning" : "Afternoon" });
  }
  return out;
}

/** The next N dates (from today) with at least one open slot. */
export function bookableDates(hours: Hours, now = nowInClinic()) {
  const dates: string[] = [];
  for (let i = 0; i <= BOOKING_WINDOW_DAYS; i++) {
    const iso = addDays(now.date, i);
    if (slotsFor(iso, hours, now).length) dates.push(iso);
  }
  return dates;
}

export function formatDate(iso: string, style: "long" | "short" = "long") {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    weekday: style === "long" ? "long" : "short",
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: style === "long" ? "numeric" : undefined,
  });
}
