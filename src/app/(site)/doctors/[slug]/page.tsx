import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, BriefcaseMedical, Check, Languages, Phone } from "lucide-react";
import { RichText } from "@/components/cms/RichText";
import { CtaBand } from "@/components/site/cta-band";
import { DoctorAvatar } from "@/components/site/doctor-avatar";
import { DoctorCard } from "@/components/site/doctor-card";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { getClinics, getDoctor, getDoctors, getSite } from "@/lib/cms/content";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const doctors = await getDoctors();
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getDoctor(slug);
  if (!doctor) return { title: "Doctor not found" };
  const title = doctor.seoTitle || `${doctor.name}, ${doctor.title}`;
  const description = doctor.seoDescription || doctor.summary || `${doctor.name}, ${doctor.title} at ${SITE_NAME}, Dar es Salaam.`;
  return {
    title,
    description,
    alternates: { canonical: `/doctors/${doctor.slug}` },
    openGraph: { type: "profile", title: `${title} | ${SITE_NAME}`, description, url: `/doctors/${doctor.slug}`, images: doctor.image ? [{ url: doctor.image }] : undefined },
  };
}

export default function DoctorPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <DoctorPageContent params={params} />
    </Suspense>
  );
}

async function DoctorPageContent({ params }: Props) {
  const { slug } = await params;
  const [doctor, doctors, clinics, site] = await Promise.all([getDoctor(slug), getDoctors(), getClinics(), getSite()]);
  if (!doctor) notFound();
  const clinic = clinics.find((c) => c.slug === doctor.clinicSlug);
  const colleagues = doctors.filter((d) => d.slug !== doctor.slug && d.clinicSlug === doctor.clinicSlug).slice(0, 3);
  // "Dr. Mahmoud Farouk Kamel Hassanein" -> "Dr. Hassanein"
  const shortName = `Dr. ${doctor.name.replace(/^Dr\.?\s*/i, "").trim().split(/\s+/).pop()}`;
  const bookHref = `/book?clinic=${doctor.clinicSlug}&doctor=${doctor.slug}`;

  const facts = [
    doctor.experience && { icon: BriefcaseMedical, label: "Experience", value: doctor.experience },
    doctor.languages && { icon: Languages, label: "Languages", value: doctor.languages },
    clinic && { icon: Award, label: "Clinic", value: clinic.name },
  ].filter(Boolean) as { icon: typeof Award; label: string; value: string }[];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Doctors", href: "/doctors" },
          { name: doctor.name, href: `/doctors/${doctor.slug}` },
        ]}
        eyebrow={clinic?.shortName}
        title={doctor.name}
        text={doctor.title}
        aside={doctor.image ? <DoctorAvatar doctor={doctor} priority sizes="(min-width: 1024px) 36vw, 100vw" className="group aspect-[4/3.4] rounded-3xl border border-line lg:aspect-square lg:max-h-[30rem] lg:justify-self-end lg:w-full" /> : undefined}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={bookHref} className="btn-red min-h-13 px-7">
            Book with {shortName}
          </Link>
          <a href={site.phoneHref} className="btn-outline min-h-13 px-6 tabular-nums">
            <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
          </a>
        </div>
      </PageHero>

      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_20rem] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          {doctor.summary && <p className="text-xl leading-relaxed text-navy-800">{doctor.summary}</p>}
          {doctor.bio && (
            <section aria-labelledby="about" className="mt-10">
              <h2 id="about" className="text-2xl font-semibold">About</h2>
              <div className="mt-4 space-y-4">
                <RichText source={doctor.bio} />
              </div>
            </section>
          )}
          {doctor.highlights.length > 0 && (
            <section aria-labelledby="areas" className="mt-12">
              <h2 id="areas" className="text-2xl font-semibold">Areas of expertise</h2>
              <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {doctor.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 border-b border-line py-3.5 text-[0.9375rem] text-navy-900">
                    <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" aria-hidden="true" strokeWidth={1.5} />
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {doctor.credentials.length > 0 && (
            <section aria-labelledby="creds" className="mt-12">
              <h2 id="creds" className="text-2xl font-semibold">Qualifications & memberships</h2>
              <ol className="mt-6 border-t border-line">
                {doctor.credentials.map((c) => (
                  <li key={c} className="border-b border-line py-3.5 leading-relaxed text-navy-800">
                    {c}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <dl className="space-y-4">
              {facts.map((f) => (
                <div key={f.label} className="flex gap-3">
                  <f.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-muted">{f.label}</dt>
                    <dd className="text-sm font-semibold leading-snug text-navy-900">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <Link href={bookHref} className="btn-red mt-6 w-full">
              Request appointment
            </Link>
            <p className="mt-3 text-center text-xs text-muted">We’ll confirm your time by phone or WhatsApp.</p>
          </div>
        </aside>
      </div>

      {colleagues.length > 0 && (
        <section className="section bg-surface" aria-labelledby="more">
          <div className="container-x">
            <h2 id="more" className="text-2xl font-semibold sm:text-3xl">More from {clinic?.name ?? "this clinic"}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colleagues.map((d) => (
                <DoctorCard key={d.slug} doctor={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand clinic={doctor.clinicSlug} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Physician",
          name: doctor.name,
          jobTitle: doctor.title,
          url: absoluteUrl(`/doctors/${doctor.slug}`),
          image: doctor.image ? absoluteUrl(doctor.image) : undefined,
          description: doctor.summary || undefined,
          knowsLanguage: doctor.languages ? doctor.languages.split(/[;,]/).map((l) => l.replace(/\(.*\)/, "").trim()) : undefined,
          worksFor: { "@id": `${absoluteUrl("/")}#organization` },
          hasCredential: doctor.credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
        }}
      />
    </>
  );
}
