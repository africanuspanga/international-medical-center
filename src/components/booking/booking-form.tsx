"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, ChevronLeft, ChevronRight, Clock, LoaderCircle, MessageCircle, Phone, Stethoscope, UserRound } from "lucide-react";
import { ClinicIcon } from "@/components/site/clinic-icon";
import { requestAppointment, type BookingInput, type BookingResult } from "@/lib/booking";
import { bookableDates, formatDate, nowInClinic, slotsFor, type Hours } from "@/lib/slots";

export type BookingClinic = { slug: string; name: string; shortName: string; icon: string; tagline: string };
export type BookingDoctor = { slug: string; name: string; title: string; clinicSlug: string; initials: string };

const VISIT_TYPES = ["New visit", "Follow-up", "Second opinion"] as const;
const STEPS = ["Clinic", "Date & time", "Your details"] as const;
const FIELD_STEP: Partial<Record<keyof BookingInput, number>> = { clinic: 0, doctor: 0, date: 1, time: 1, name: 2, phone: 2, email: 2, consent: 2 };

type Form = {
  clinic: string;
  doctor: string;
  visitType: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
  website: string;
};

export function BookingForm({
  clinics,
  doctors,
  hours,
  phone,
  phoneHref,
  whatsappHref,
}: {
  clinics: BookingClinic[];
  doctors: BookingDoctor[];
  hours: Hours;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}) {
  const params = useSearchParams();
  const initialClinic = clinics.some((c) => c.slug === params.get("clinic")) ? params.get("clinic")! : "";
  const initialDoctor = doctors.find((d) => d.slug === params.get("doctor") && (!initialClinic || d.clinicSlug === initialClinic));

  const [form, setForm] = useState<Form>({
    clinic: initialDoctor?.clinicSlug ?? initialClinic,
    doctor: initialDoctor?.slug ?? "",
    visitType: "New visit",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
    consent: false,
    website: "",
  });
  const [step, setStep] = useState(0);
  const [error, setError] = useState<{ message: string; field?: keyof BookingInput } | null>(null);
  const [result, setResult] = useState<Extract<BookingResult, { ok: true }> | null>(null);
  const [pending, startTransition] = useTransition();
  const topRef = useRef<HTMLDivElement>(null);

  // Dates depend on "now", so compute them only in the browser.
  const [now, setNow] = useState<ReturnType<typeof nowInClinic> | null>(null);
  useEffect(() => {
    const tick = () => setNow(nowInClinic());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const dates = useMemo(() => (now ? bookableDates(hours, now) : []), [hours, now]);
  const slots = useMemo(() => (now && form.date ? slotsFor(form.date, hours, now) : []), [form.date, hours, now]);

  const clinic = clinics.find((c) => c.slug === form.clinic);
  const clinicDoctors = doctors.filter((d) => d.clinicSlug === form.clinic);
  const doctor = doctors.find((d) => d.slug === form.doctor);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => {
      const next = { ...f, [key]: value };
      if (key === "clinic" && value !== f.clinic) next.doctor = "";
      if (key === "date" && value !== f.date) next.time = "";
      return next;
    });
    if (error?.field === key) setError(null);
  };

  // A chosen time that has since passed no longer counts as chosen.
  const time = slots.some((s) => s.value === form.time) ? form.time : "";

  const canNext = [Boolean(form.clinic), Boolean(form.date && time), true][step];

  const go = (n: number) => {
    setStep(n);
    setError(null);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) {
      if (canNext) go(step + 1);
      return;
    }
    if (form.name.trim().length < 2) return setError({ message: "Please enter your full name.", field: "name" });
    if (form.phone.replace(/\D/g, "").length < 9) return setError({ message: "Please enter a phone number we can reach you on.", field: "phone" });
    if (!form.consent) return setError({ message: "Please agree to be contacted about your appointment.", field: "consent" });

    startTransition(async () => {
      try {
        const res = await requestAppointment({ ...form, time, doctor: form.doctor || undefined });
        if (res.ok) {
          setResult(res);
          requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
        } else {
          setError({ message: res.error, field: res.field });
          const s = res.field ? FIELD_STEP[res.field] : undefined;
          if (s !== undefined && s !== step) setStep(s);
        }
      } catch {
        setError({ message: `We couldn’t send your request. Please call or WhatsApp us on ${phone}.` });
      }
    });
  }

  if (result) return <Confirmation result={result} phone={phone} phoneHref={phoneHref} whatsappHref={whatsappHref} topRef={topRef} />;

  return (
    <div ref={topRef} className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10">
        <form onSubmit={submit} noValidate className="min-w-0">
          {/* Progress */}
          <ol className="flex items-center gap-2" aria-label="Booking steps">
            {STEPS.map((label, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={label} className="flex flex-1 items-center gap-2">
                  <button
                    type="button"
                    disabled={i > step}
                    onClick={() => go(i)}
                    aria-current={current ? "step" : undefined}
                    className="group flex items-center gap-2.5 disabled:cursor-default"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${
                        done ? "bg-navy-800 text-white" : current ? "bg-brand-red text-white" : "bg-navy-50 text-navy-400"
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" aria-hidden="true" strokeWidth={3} /> : i + 1}
                    </span>
                    <span className={`hidden text-sm font-semibold sm:block ${current || done ? "text-navy-900" : "text-navy-400"}`}>{label}</span>
                  </button>
                  {i < STEPS.length - 1 && <span className={`h-px flex-1 ${done ? "bg-navy-800" : "bg-line"}`} aria-hidden="true" />}
                </li>
              );
            })}
          </ol>
          <p className="sr-only" aria-live="polite">
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </p>

          <div className="mt-8">
            {step === 0 && (
              <div className="space-y-10">
                <fieldset className="min-w-0">
                  <legend className="text-xl font-semibold text-navy-900">Which clinic would you like to visit?</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {clinics.map((c) => {
                      const active = form.clinic === c.slug;
                      return (
                        <label
                          key={c.slug}
                          className={`relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-400 ${
                            active ? "border-navy-800 bg-navy-50/60 ring-1 ring-navy-800" : "border-line bg-white hover:border-navy-300"
                          }`}
                        >
                          <input type="radio" name="clinic" value={c.slug} checked={active} onChange={() => set("clinic", c.slug)} className="sr-only" />
                          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${active ? "bg-navy-800 text-white" : "bg-sky-tint text-navy-700"}`}>
                            <ClinicIcon name={c.icon} className="h-5 w-5" />
                          </span>
                          <span className="min-w-0 pr-6">
                            <span className="block font-semibold text-navy-900">{c.name}</span>
                            <span className="mt-0.5 line-clamp-2 block text-sm leading-snug text-muted">{c.tagline}</span>
                          </span>
                          {active && (
                            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-navy-800 text-white">
                              <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {clinic && clinicDoctors.length > 0 && (
                  <fieldset className="min-w-0">
                    <legend className="text-xl font-semibold text-navy-900">Preferred doctor</legend>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {[{ slug: "", name: "Any available specialist", title: "Earliest available appointment", initials: "" }, ...clinicDoctors].map((d) => {
                        const active = form.doctor === d.slug;
                        return (
                          <label
                            key={d.slug || "any"}
                            className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-400 ${
                              active ? "border-navy-800 bg-navy-50/60 ring-1 ring-navy-800" : "border-line bg-white hover:border-navy-300"
                            }`}
                          >
                            <input type="radio" name="doctor" value={d.slug} checked={active} onChange={() => set("doctor", d.slug)} className="sr-only" />
                            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${active ? "bg-navy-800 text-white" : "bg-navy-100 text-navy-700"}`}>
                              {d.initials || <Stethoscope className="h-5 w-5" aria-hidden="true" />}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-semibold leading-snug text-navy-900">{d.name}</span>
                              <span className="block truncate text-sm text-muted">{d.title}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {clinic && (
                  <fieldset className="min-w-0">
                    <legend className="text-xl font-semibold text-navy-900">Type of visit</legend>
                    <div className="mt-5 inline-flex flex-wrap gap-2 rounded-2xl bg-navy-50 p-1.5">
                      {VISIT_TYPES.map((v) => (
                        <label
                          key={v}
                          className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-400 ${
                            form.visitType === v ? "bg-white text-navy-900 shadow-sm" : "text-navy-600 hover:text-navy-900"
                          }`}
                        >
                          <input type="radio" name="visitType" value={v} checked={form.visitType === v} onChange={() => set("visitType", v)} className="sr-only" />
                          {v}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-10">
                <DatePicker dates={dates} value={form.date} onChange={(d) => set("date", d)} loading={!now} />
                {form.date && (
                  <fieldset className="min-w-0">
                    <legend className="text-xl font-semibold text-navy-900">Preferred time on {formatDate(form.date, "short")}</legend>
                    <p className="mt-1 text-sm text-muted">Times are in Dar es Salaam (EAT). We’ll confirm the exact time with you.</p>
                    {(["Morning", "Afternoon"] as const).map((period) => {
                      const list = slots.filter((s) => s.period === period);
                      if (!list.length) return null;
                      return (
                        <div key={period} className="mt-6">
                          <p className="mb-3 text-sm font-semibold text-navy-700">{period}</p>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                            {list.map((s) => {
                              const active = time === s.value;
                              return (
                                <label
                                  key={s.value}
                                  className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-400 ${
                                    active ? "border-navy-800 bg-navy-800 text-white" : "border-line bg-white text-navy-800 hover:border-navy-400"
                                  }`}
                                >
                                  <input type="radio" name="time" value={s.value} checked={active} onChange={() => set("time", s.value)} className="sr-only" />
                                  {s.label}
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </fieldset>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-navy-900">Your details</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" id="name" error={error?.field === "name"}>
                    <input id="name" className="input" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} required aria-invalid={error?.field === "name" || undefined} />
                  </Field>
                  <Field label="Phone / WhatsApp" id="phone" error={error?.field === "phone"}>
                    <input id="phone" className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="+255 7xx xxx xxx" value={form.phone} onChange={(e) => set("phone", e.target.value)} required aria-invalid={error?.field === "phone" || undefined} />
                  </Field>
                  <Field label="Email" optional id="email" error={error?.field === "email"} className="sm:col-span-2">
                    <input id="email" className="input" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} aria-invalid={error?.field === "email" || undefined} />
                  </Field>
                  <Field label="Reason for visit" optional id="notes" className="sm:col-span-2">
                    <textarea id="notes" className="input min-h-28 py-3" rows={4} maxLength={1000} placeholder="Briefly describe your symptoms or what you’d like help with." value={form.notes} onChange={(e) => set("notes", e.target.value)} />
                  </Field>
                </div>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
                </div>
                <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${error?.field === "consent" ? "border-brand-red bg-red-50/50" : "border-line"}`}>
                  <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 rounded accent-navy-800" />
                  <span className="text-sm leading-relaxed text-navy-800">
                    I agree to be contacted by phone, WhatsApp or email about this appointment. See our{" "}
                    <Link href="/privacy" className="font-semibold underline underline-offset-2" target="_blank">
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>
              </div>
            )}
          </div>

          {error && (
            <p role="alert" className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              {error.message}
            </p>
          )}

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-6">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="btn-outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
              </button>
            ) : (
              <span />
            )}
            {step < 2 ? (
              <button type="submit" disabled={!canNext} className="btn-primary min-w-36 disabled:cursor-not-allowed disabled:opacity-40">
                Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" disabled={pending} className="btn-red min-w-44 disabled:opacity-70">
                {pending ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Request appointment
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        {/* Summary */}
        <aside className="order-first lg:order-none lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[var(--radius-card)] bg-surface p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-navy-900">Your appointment</h2>
            <dl className="mt-4 space-y-3.5 text-sm">
              <SummaryRow icon={<ClinicIcon name={clinic?.icon ?? "stethoscope"} className="h-4 w-4" />} label="Clinic" value={clinic?.name} />
              <SummaryRow icon={<UserRound className="h-4 w-4" aria-hidden="true" />} label="Doctor" value={clinic ? doctor?.name ?? "Any available specialist" : undefined} />
              <SummaryRow
                icon={<Clock className="h-4 w-4" aria-hidden="true" />}
                label="Date & time"
                value={form.date ? `${formatDate(form.date, "short")}${time ? ` · ${slots.find((s) => s.value === time)?.label ?? ""}` : ""}` : undefined}
              />
            </dl>
            <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted max-lg:hidden">
              This is a request — our team will call or WhatsApp you to confirm. Prefer to talk?{" "}
              <a href={phoneHref} className="font-semibold text-navy-800 hover:underline">
                {phone}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SummaryRow({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-navy-700">{icon}</span>
      <div className="min-w-0">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className={value ? "font-semibold text-navy-900" : "text-navy-300"}>{value || "Not selected"}</dd>
      </div>
    </div>
  );
}

function Field({ label, id, optional, error, className = "", children }: { label: string; id: string; optional?: boolean; error?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      <div className={error ? "[&_.input]:border-brand-red [&_.input]:ring-1 [&_.input]:ring-brand-red" : ""}>{children}</div>
    </div>
  );
}

function DatePicker({ dates, value, onChange, loading }: { dates: string[]; value: string; onChange: (d: string) => void; loading: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: "smooth" });
  const month = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <fieldset className="min-w-0">
      <div className="flex items-end justify-between gap-4">
        <legend className="text-xl font-semibold text-navy-900">Choose a day</legend>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => scroll(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy-700 hover:border-navy-400" aria-label="Earlier dates">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scroll(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy-700 hover:border-navy-400" aria-label="Later dates">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="mt-1 text-sm text-muted">{value ? month(value) : dates[0] ? month(dates[0]) : " "}</p>
      <div ref={scroller} className="no-scrollbar -mx-1 mt-4 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
        {loading
          ? Array.from({ length: 8 }, (_, i) => <span key={i} className="h-[5.25rem] w-[4.5rem] shrink-0 animate-pulse rounded-2xl bg-navy-50" />)
          : dates.map((d) => {
              const active = value === d;
              const dt = new Date(`${d}T12:00:00Z`);
              return (
                <label
                  key={d}
                  className={`flex h-[5.25rem] w-[4.5rem] shrink-0 cursor-pointer snap-start flex-col items-center justify-center rounded-2xl border transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy-400 ${
                    active ? "border-navy-800 bg-navy-800 text-white" : "border-line bg-white text-navy-900 hover:border-navy-400"
                  }`}
                >
                  <input type="radio" name="date" value={d} checked={active} onChange={() => onChange(d)} className="sr-only" aria-label={formatDate(d)} />
                  <span className={`text-xs font-medium ${active ? "text-navy-200" : "text-muted"}`}>{dt.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}</span>
                  <span className="text-xl font-semibold leading-tight">{dt.getUTCDate()}</span>
                  <span className={`text-xs ${active ? "text-navy-200" : "text-muted"}`}>{dt.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" })}</span>
                </label>
              );
            })}
      </div>
    </fieldset>
  );
}

function Confirmation({
  result,
  phone,
  phoneHref,
  whatsappHref,
  topRef,
}: {
  result: Extract<BookingResult, { ok: true }>;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  topRef: React.RefObject<HTMLDivElement | null>;
}) {
  const wa = `${whatsappHref}?text=${encodeURIComponent(`Hello, I just requested an appointment online. My reference is ${result.reference}.`)}`;
  return (
    <div ref={topRef} className="mx-auto max-w-2xl scroll-mt-28 text-center" role="status">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="h-8 w-8" aria-hidden="true" strokeWidth={2.5} />
      </span>
      <h2 className="mt-6 text-3xl font-semibold sm:text-4xl">Request received</h2>
      <p className="mx-auto mt-3 max-w-lg text-lg leading-relaxed text-muted">
        Thank you. Our team will call or WhatsApp you shortly to confirm your appointment time.
      </p>
      <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-white p-6 text-left shadow-[var(--shadow-soft)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <span className="text-sm text-muted">Reference</span>
          <span className="rounded-xl bg-navy-50 px-3 py-1.5 font-mono text-lg font-semibold tracking-wider text-navy-900">{result.reference}</span>
        </div>
        {result.clinic && (
          <dl className="grid gap-4 pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Clinic</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">{result.clinic}</dd>
            </div>
            <div>
              <dt className="text-muted">Doctor</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">{result.doctor}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted">Requested time</dt>
              <dd className="mt-0.5 font-semibold text-navy-900">
                {result.date} · {result.time}
              </dd>
            </div>
          </dl>
        )}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Message us on WhatsApp
        </a>
        <a href={phoneHref} className="btn-outline">
          <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
        </a>
      </div>
      <Link href="/" className="mt-6 inline-block text-sm font-semibold text-navy-700 hover:text-brand-red">
        Back to home
      </Link>
    </div>
  );
}
