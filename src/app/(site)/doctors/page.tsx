import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/site/cta-band";
import { DoctorCard } from "@/components/site/doctor-card";
import { PageHero } from "@/components/site/page-hero";
import { getClinics, getDoctors } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet the international specialists at International Medical Center, Dar es Salaam — gynecology, dermatology, dental, orthopedics, cardiology and gastroenterology.",
  alternates: { canonical: "/doctors" },
};

export default async function DoctorsPage() {
  const [doctors, clinics] = await Promise.all([getDoctors(), getClinics()]);
  const groups = clinics
    .map((c) => ({ clinic: c, doctors: doctors.filter((d) => d.clinicSlug === c.slug) }))
    .filter((g) => g.doctors.length);
  const others = doctors.filter((d) => !clinics.some((c) => c.slug === d.clinicSlug));

  return (
    <>
      <PageHero
        crumbs={[{ name: "Doctors", href: "/doctors" }]}
        eyebrow="Our specialists"
        title="Experienced doctors who take time to listen"
        text="Consultants trained and practising internationally, offering consultations in English, Arabic, Russian and Turkish."
      >
        {groups.length > 1 && (
          <nav aria-label="Jump to clinic" className="mt-8 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a key={g.clinic.slug} href={`#${g.clinic.slug}`} className="chip bg-white px-3.5 py-2 text-sm hover:border-navy-300 hover:text-navy-900">
                {g.clinic.shortName}
              </a>
            ))}
          </nav>
        )}
      </PageHero>

      <div className="container-x space-y-16 pb-8 pt-4">
        {groups.map((g) => (
          <section key={g.clinic.slug} id={g.clinic.slug} aria-labelledby={`h-${g.clinic.slug}`} className="scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
              <h2 id={`h-${g.clinic.slug}`} className="text-2xl font-semibold">{g.clinic.name}</h2>
              <Link href={`/clinics/${g.clinic.slug}`} className="text-sm font-semibold text-navy-700 hover:text-brand-red">
                About this clinic →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.doctors.map((d) => (
                <DoctorCard key={d.slug} doctor={d} />
              ))}
            </div>
          </section>
        ))}
        {others.length > 0 && (
          <section aria-label="Other specialists" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((d) => (
              <DoctorCard key={d.slug} doctor={d} />
            ))}
          </section>
        )}
      </div>
      <CtaBand />
    </>
  );
}
