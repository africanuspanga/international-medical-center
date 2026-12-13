import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RichText } from "@/components/cms/RichText";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { getClinics, getDoctors, getGallery, getSite } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "International Medical Center is an American healthcare institution in Dar es Salaam, bringing international specialists and an on-site laboratory under one roof.",
  alternates: { canonical: "/about" },
};

const FAMILY = [
  { name: "International Eye Hospital", text: "Eye tests, glasses and eye surgery, including cataract, glaucoma and retina care.", href: "https://www.internationaleyehospital.com" },
  { name: "Hope IVF", text: "Fertility assessment, IVF, and egg and sperm freezing.", href: "https://www.hopeivf.co.tz" },
];

export default async function AboutPage() {
  const [site, clinics, doctors, gallery] = await Promise.all([getSite(), getClinics(), getDoctors(), getGallery()]);
  const photos = gallery.slice(0, 8);
  const values = [
    { title: "Safety first", text: "Sterilised instruments and strict hygiene rules in every room." },
    { title: "Specialist-led", text: "Each clinic is led by an experienced consultant." },
    { title: "Lab and imaging on site", text: "Blood tests and scans are done in the same building, so results come back sooner." },
    { title: "Clear communication", text: "Consultations in English, Arabic, Russian and Turkish." },
    { title: "Respect & privacy", text: "Private consultation rooms and time for your questions." },
    { title: "International experience", text: "Doctors trained across Africa, the Middle East, Europe and Asia." },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About International Medical Center"
        title={site.about.title}
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/reception-front.jpg" alt="The International Medical Center reception" fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        }
      >
        <div className="mt-6 max-w-2xl space-y-4">
          <RichText source={site.about.text} />
        </div>
      </PageHero>

      <section className="border-y border-line bg-white">
        <dl className="container-x grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
          {[
            { v: clinics.length, l: "Specialist clinics" },
            { v: doctors.length, l: "International consultants" },
            { v: "4", l: "Consultation languages" },
            { v: "1", l: "Building for consultations, lab and imaging" },
          ].map((s) => (
            <div key={s.l} className="px-2">
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-4xl font-semibold tabular-nums tracking-tight text-navy-900">{s.v}</dd>
              <dd className="mt-1 text-sm text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="values">
        <div className="container-x">
          <SectionHeading id="values" eyebrow="What guides us" title="Care you can trust" align="center" />
          <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t border-navy-200 pt-5">
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section bg-surface" aria-labelledby="inside">
          <div className="container-x">
            <SectionHeading id="inside" eyebrow="Our center" title="Inside International Medical Center" />
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.map((p, i) => (
                <figure key={p.src} className={`relative overflow-hidden rounded-2xl bg-navy-100 ${i === 0 || i === 5 ? "col-span-2 aspect-[2/1] md:aspect-auto md:row-span-2" : "aspect-square"}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="family">
        <div className="container-x">
          <SectionHeading id="family" eyebrow="Our family" title="Part of a trusted healthcare group" text="International Medical Center shares its standards and values with our sister hospitals in Dar es Salaam." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {FAMILY.map((f) => (
              <a key={f.name} href={f.href} target="_blank" rel="noopener" className="card group flex items-start justify-between gap-6 p-6 transition-colors hover:border-navy-300 hover:bg-navy-50/40">
                <span>
                  <span className="block text-lg font-semibold text-navy-900">{f.name}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">{f.text}</span>
                </span>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-navy-400 transition-colors group-hover:text-navy-800" strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Looking for a specialist? <Link href="/doctors" className="font-semibold text-navy-800 underline underline-offset-4">Meet our doctors</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
