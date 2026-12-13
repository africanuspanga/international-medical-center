import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Check, Clock, MessageCircle, Phone } from "lucide-react";
import { RichText } from "@/components/cms/RichText";
import { ClinicIcon } from "@/components/site/clinic-icon";
import { CtaBand } from "@/components/site/cta-band";
import { DoctorCard } from "@/components/site/doctor-card";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { PageSkeleton } from "@/components/site/page-skeleton";
import { SectionHeading } from "@/components/site/section-heading";
import { getClinic, getClinics, getDoctors, getSite, type Clinic } from "@/lib/cms/content";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const clinics = await getClinics();
  return clinics.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const clinic = await getClinic(slug);
  if (!clinic) return { title: "Clinic not found" };
  const title = clinic.seoTitle || `${clinic.name} in Dar es Salaam`;
  const description = clinic.seoDescription || clinic.summary || clinic.tagline;
  const image = clinic.image || clinic.cardImage;
  return {
    title,
    description,
    alternates: { canonical: `/clinics/${clinic.slug}` },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: `/clinics/${clinic.slug}`, images: image ? [{ url: image }] : undefined },
  };
}

/** Group service cards under their section headings, keeping the CMS order. */
function sections(clinic: Clinic) {
  const out: { name: string; groups: Clinic["serviceGroups"] }[] = [];
  for (const g of clinic.serviceGroups) {
    const name = g.section?.trim() || "";
    const last = out[out.length - 1];
    if (last && last.name === name) last.groups.push(g);
    else out.push({ name, groups: [g] });
  }
  return out;
}

export default function ClinicPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ClinicPageContent params={params} />
    </Suspense>
  );
}

async function ClinicPageContent({ params }: Props) {
  const { slug } = await params;
  const [clinic, doctors, site] = await Promise.all([getClinic(slug), getDoctors(), getSite()]);
  if (!clinic) notFound();

  const team = doctors.filter((d) => d.clinicSlug === clinic.slug);
  const image = clinic.image || clinic.cardImage;
  const phone = clinic.phone || site.phone;
  const phoneHref = `tel:+${phone.replace(/\D/g, "")}`;
  const isLab = clinic.slug === "laboratory";
  const groups = sections(clinic);
  const serviceCount = clinic.serviceGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Clinics", href: "/clinics" },
          { name: clinic.name, href: `/clinics/${clinic.slug}` },
        ]}
        eyebrow={clinic.shortName}
        title={clinic.name}
        text={clinic.tagline}
        aside={
          image ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy-100 shadow-[var(--shadow-lift)]">
              <Image src={image} alt={`${clinic.name} at ${SITE_NAME}`} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            </div>
          ) : (
            <div className="relative hidden aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-800 to-navy-950 lg:flex" aria-hidden="true">
              <svg className="absolute inset-0 h-full w-full text-white/[0.06]" viewBox="0 0 400 300" fill="none">
                {[60, 100, 140, 180, 220].map((r) => (
                  <circle key={r} cx="320" cy="250" r={r} stroke="currentColor" strokeWidth="1.5" />
                ))}
              </svg>
              <span className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white/10 text-white backdrop-blur">
                <ClinicIcon name={clinic.icon} className="h-14 w-14" />
              </span>
            </div>
          )
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/book?clinic=${clinic.slug}`} className="btn-red min-h-13 px-7">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" /> {isLab ? "Book a test" : "Book an appointment"}
          </Link>
          <a href={phoneHref} className="btn-soft min-h-13 px-6">
            <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
          </a>
        </div>
      </PageHero>

      <div className="container-x grid gap-12 py-12 lg:grid-cols-[1fr_20rem] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          {/* Overview */}
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-2xl font-semibold sm:text-3xl">Overview</h2>
            {clinic.summary && <p className="mt-4 text-lg leading-relaxed text-navy-800">{clinic.summary}</p>}
            {clinic.body && (
              <div className="mt-4 space-y-4">
                <RichText source={clinic.body} />
              </div>
            )}
            {clinic.highlights.length > 0 && (
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {clinic.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl bg-surface px-4 py-3.5 text-[0.9375rem] font-medium text-navy-900">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-800 text-white">
                      <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Services */}
          {clinic.serviceGroups.length > 0 && (
            <section aria-labelledby="services" className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="services" className="text-2xl font-semibold sm:text-3xl">
                  {isLab ? "Tests we offer" : "Conditions & treatments"}
                </h2>
                <p className="text-sm text-muted">{serviceCount} {isLab ? "tests" : "services"}</p>
              </div>
              {isLab && (
                <p className="mt-3 text-muted">
                  Looking for a specific test?{" "}
                  <Link href="/lab-tests" className="font-semibold text-navy-800 underline underline-offset-4 hover:text-brand-red">
                    Search the full test list
                  </Link>
                  .
                </p>
              )}
              <div className="mt-8 space-y-10">
                {groups.map((s, si) => (
                  <div key={s.name || si}>
                    {s.name && <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-brand-red">{s.name}</h3>}
                    <div className="grid gap-4 md:grid-cols-2">
                      {s.groups.map((g) => (
                        <div key={g.title} className="card p-6">
                          <h4 className="font-semibold text-navy-900">{g.title}</h4>
                          {g.description && <p className="mt-1.5 text-sm leading-relaxed text-muted">{g.description}</p>}
                          {g.items.length > 0 && (
                            <ul className="mt-4 space-y-2">
                              {g.items.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-800">
                                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" aria-hidden="true" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Why this clinic */}
          {clinic.features.length > 0 && (
            <section aria-labelledby="why" className="mt-16">
              <h2 id="why" className="text-2xl font-semibold sm:text-3xl">Why choose us</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {clinic.features.map((f, i) => (
                  <div key={f.title} className="rounded-[var(--radius-card)] bg-surface p-6">
                    <span className="text-sm font-semibold text-brand-red">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-tint text-navy-700">
              <ClinicIcon name={clinic.icon} className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">{isLab ? "Book a test" : "Book a consultation"}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">Pick a preferred time online. We’ll confirm by phone or WhatsApp.</p>
            <div className="mt-5 grid gap-2">
              <Link href={`/book?clinic=${clinic.slug}`} className="btn-red">
                <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Request appointment
              </Link>
              <a href={phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> {phone}
              </a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
            <div className="mt-6 flex gap-3 border-t border-line pt-5 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" aria-hidden="true" />
              <p className="leading-relaxed text-navy-800">
                Mon–Fri: {site.hours.weekday}
                <br />
                Sat: {site.hours.saturday}
                <br />
                Sun: {site.hours.sunday}
              </p>
            </div>
          </div>
        </aside>
      </div>

      {team.length > 0 && (
        <section className="section bg-surface" aria-labelledby="team">
          <div className="container-x">
            <SectionHeading id="team" eyebrow="Your specialists" title={team.length === 1 ? "Meet your doctor" : "Meet the team"} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((d) => (
                <DoctorCard key={d.slug} doctor={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand clinic={clinic.slug} title={isLab ? "Need a check-up or test?" : `Book with our ${clinic.shortName.toLowerCase()} team`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: `${clinic.name} — ${SITE_NAME}`,
          url: absoluteUrl(`/clinics/${clinic.slug}`),
          description: clinic.summary || clinic.tagline,
          image: image ? absoluteUrl(image) : undefined,
          telephone: phone,
          parentOrganization: { "@id": `${absoluteUrl("/")}#organization` },
          availableService: clinic.serviceGroups.flatMap((g) => g.items).slice(0, 40).map((name) => ({ "@type": isLab ? "MedicalTest" : "MedicalProcedure", name })),
          employee: team.map((d) => ({ "@type": "Physician", name: d.name, url: absoluteUrl(`/doctors/${d.slug}`) })),
        }}
      />
    </>
  );
}
