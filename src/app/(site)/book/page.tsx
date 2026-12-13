import { Suspense } from "react";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/booking/booking-form";
import { PageHero } from "@/components/site/page-hero";
import { getClinics, getDoctors, getSite } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment with a specialist at International Medical Center, Dar es Salaam. Choose a clinic, doctor and preferred time and we’ll confirm by phone or WhatsApp.",
  alternates: { canonical: "/book" },
};

function FormSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]" aria-hidden="true">
      <div>
        <div className="h-8 w-full max-w-md animate-pulse rounded-full bg-navy-50" />
        <div className="mt-10 h-7 w-72 animate-pulse rounded-lg bg-navy-50" />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-[5.5rem] animate-pulse rounded-2xl bg-navy-50" />
          ))}
        </div>
      </div>
      <div className="order-first h-56 animate-pulse rounded-[var(--radius-card)] bg-surface lg:order-none" />
    </div>
  );
}

export default async function BookPage() {
  const [clinics, doctors, site] = await Promise.all([getClinics(), getDoctors(), getSite()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book an appointment", href: "/book" }]}
        title="Book an appointment"
        text="Choose a clinic and a time that suits you. It takes about a minute, and our team will confirm by phone or WhatsApp."
      >
        <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy-700">
          <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Your details are only used to arrange your visit.
        </p>
      </PageHero>
      <section className="container-x pb-20 pt-2 lg:pb-28">
        <Suspense fallback={<FormSkeleton />}>
          <BookingForm
            clinics={clinics.map((c) => ({ slug: c.slug, name: c.name, shortName: c.shortName, icon: c.icon, tagline: c.tagline }))}
            doctors={doctors.map((d) => ({ slug: d.slug, name: d.name, title: d.title, clinicSlug: d.clinicSlug, initials: d.initials }))}
            hours={site.hours}
            phone={site.phone}
            phoneHref={site.phoneHref}
            whatsappHref={site.whatsappHref}
          />
        </Suspense>
      </section>
    </>
  );
}
