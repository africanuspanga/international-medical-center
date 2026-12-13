import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CalendarCheck, Clock, FlaskConical, MapPin, MessageCircle, Phone, Stethoscope, Star } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ClinicCard } from "@/components/site/clinic-card";
import { DoctorCard } from "@/components/site/doctor-card";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { SectionHeading } from "@/components/site/section-heading";
import { getClinics, getDoctors, getFaqs, getGallery, getHeroCards, getSite, getTestimonials } from "@/lib/cms/content";

export default async function HomePage() {
  const [site, clinics, doctors, cards, gallery, testimonials, faqs] = await Promise.all([
    getSite(),
    getClinics(),
    getDoctors(),
    getHeroCards(),
    getGallery(),
    getTestimonials(),
    getFaqs(),
  ]);
  const lab = clinics.find((c) => c.slug === "laboratory");
  const testCount = lab ? lab.serviceGroups.reduce((n, g) => n + g.items.length, 0) : 0;
  const clinicName = (slug: string) => clinics.find((c) => c.slug === slug)?.shortName;
  const homePhotos = gallery.filter((g) => g.showOnHome).slice(0, 5);

  const quick = [
    { href: "/book", icon: CalendarCheck, title: "Book an appointment", text: "Request a time online in a minute" },
    { href: "/doctors", icon: Stethoscope, title: "Find a doctor", text: `${doctors.length} international specialists` },
    { href: "/clinics", icon: Building2, title: "Explore clinics", text: `${clinics.length} specialties under one roof` },
    { href: "/lab-tests", icon: FlaskConical, title: "Laboratory tests", text: "Check-ups, panels and screening" },
  ];

  const values = [
    { title: "American standards of care", text: "Clinical protocols, hygiene and patient safety held to the standards of an American healthcare institution." },
    { title: "International specialists", text: "Experienced doctors trained and practising across Africa, the Middle East, Europe and Asia." },
    { title: "Everything under one roof", text: "Consultations, diagnostics and an on-site laboratory, so your care is joined up and quicker." },
    { title: "Clear communication", text: "Unhurried consultations in English, Arabic, Russian or Turkish, with treatment plans explained simply." },
  ];

  return (
    <>
      <Hero site={site} cards={cards} testCount={testCount} clinicCount={clinics.length} />

      {/* Quick actions */}
      <section aria-label="Quick links" className="pt-8 lg:pt-10">
        <div className="container-x">
          <div className="grid gap-1 rounded-2xl border border-line bg-white p-1 sm:grid-cols-2 lg:grid-cols-4">
            {quick.map((q, i) => (
              <Link
                key={q.href}
                href={q.href}
                className={`group flex items-center gap-4 rounded-xl p-4 transition-colors sm:p-5 ${i === 0 ? "bg-navy-900 text-white hover:bg-navy-950" : "hover:bg-navy-50"}`}
              >
                <q.icon className={`h-5 w-5 shrink-0 ${i === 0 ? "text-white" : "text-navy-500"}`} strokeWidth={1.5} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className={`block font-semibold ${i === 0 ? "text-white" : "text-navy-900"}`}>{q.title}</span>
                  <span className={`block text-sm ${i === 0 ? "text-navy-200" : "text-muted"}`}>{q.text}</span>
                </span>
                <ArrowRight strokeWidth={1.5} className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${i === 0 ? "text-white" : "text-navy-300"}`} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clinics */}
      <section className="section" aria-labelledby="clinics-title">
        <div className="container-x">
          <SectionHeading
            id="clinics-title"
            eyebrow="Our clinics"
            title="Specialist care, all in one place"
            text="From pregnancy and skin care to heart, joint and digestive health — supported by a comprehensive on-site laboratory."
            action={
              <Link href="/clinics" className="btn-outline">
                All clinics & services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clinics.map((c, i) => (
              <ClinicCard key={c.slug} clinic={c} index={i} />
            ))}
            <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-navy-900 p-6 text-white">
              <div>
                <h3 className="text-lg font-semibold text-white">Not sure which clinic you need?</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200">Tell us what’s troubling you and our team will guide you to the right specialist.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href={site.phoneHref} className="btn min-h-11 bg-white px-5 text-sm text-navy-900 hover:bg-navy-100">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Call us
                </a>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost-light min-h-11 px-5 text-sm">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why ICM */}
      <section className="section bg-surface" aria-labelledby="why-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-3xl">
              <Image src="/images/reception-wide.jpg" alt="The International Medical Center reception at Tropical Center, Dar es Salaam" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Why International Medical Center" title="World-class medicine, delivered with care" />
            <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="border-t border-navy-200 pt-5">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-outline mt-10">
              About us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors */}
      {doctors.length > 0 && (
        <section className="section" aria-labelledby="doctors-title">
          <div className="container-x">
            <SectionHeading
              id="doctors-title"
              eyebrow="Our specialists"
              title="Meet the doctors"
              text="Experienced consultants who take the time to listen, explain and plan your care with you."
              action={
                <Link href="/doctors" className="btn-outline">
                  All doctors <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.slice(0, 6).map((d) => (
                <DoctorCard key={d.slug} doctor={d} clinicName={clinicName(d.clinicSlug)} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Laboratory */}
      {lab && (
        <section className="px-3 sm:px-5" aria-labelledby="lab-title">
          <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-3xl bg-navy-900 text-white">
            <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-24">
              <div>
                <p className="eyebrow text-[#ff8a8e]">On-site laboratory</p>
                <h2 id="lab-title" className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-[2.6rem]">
                  Check-ups and specialty tests, without the extra trip
                </h2>
                <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-navy-200">{lab.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/lab-tests" className="btn min-h-12 bg-white text-navy-900 hover:bg-navy-100">
                    Browse {Math.floor(testCount / 10) * 10}+ tests <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/book?clinic=laboratory" className="btn-ghost-light">
                    Book a test
                  </Link>
                </div>
              </div>
              <ul className="grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-8">
                {lab.highlights.map((h) => (
                  <li key={h} className="border-b border-white/15 py-4 text-[0.9375rem] font-medium text-white">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Facility */}
      {homePhotos.length >= 3 && (
        <section className="section" aria-labelledby="facility-title">
          <div className="container-x">
            <SectionHeading
              id="facility-title"
              eyebrow="Our center"
              title="Modern, calm and easy to reach"
              text="A purpose-built center at Tropical Center on New Bagamoyo Road, with modern equipment across every clinic."
            />
            <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4">
              {homePhotos.map((p, i) => (
                <figure key={p.src} className={`group relative overflow-hidden rounded-3xl bg-navy-100 ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                  <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/70 to-transparent p-4 pt-10 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 max-lg:opacity-100">
                    {p.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="section bg-surface" aria-labelledby="stories-title">
          <div className="container-x">
            <SectionHeading id="stories-title" eyebrow="Patient stories" title="What our patients say" align="center" />
            <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 6).map((t) => (
                <figure key={t.name + t.text.slice(0, 20)} className="flex flex-col border-t border-navy-200 pt-6">
                  <div className="flex gap-0.5 text-navy-800" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }, (_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 leading-relaxed text-navy-800">“{t.text}”</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-navy-900">{t.name}</span>
                    {t.clinic && <span className="text-muted"> · {t.clinic}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ + visit */}
      <section className={`section ${testimonials.length ? "" : "bg-surface"}`} aria-labelledby="faq-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <SectionHeading id="faq-title" eyebrow="Good to know" title="Frequently asked questions" />
            <div className="mt-10">
              <FaqList faqs={faqs} />
            </div>
          </div>
          <aside className="card h-fit p-6 sm:p-8 lg:mt-[6.5rem]">
            <h3 className="text-xl font-semibold">Plan your visit</h3>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
                <span className="whitespace-pre-line leading-relaxed text-navy-800">{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
                <span className="leading-relaxed text-navy-800">
                  Mon–Fri: {site.hours.weekday}
                  <br />
                  Saturday: {site.hours.saturday}
                  <br />
                  Sunday: {site.hours.sunday}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
                <a href={site.phoneHref} className="font-semibold text-navy-900 hover:underline">{site.phone}</a>
              </li>
            </ul>
            <div className="mt-7 grid gap-2">
              <Link href="/book" className="btn-red">
                Book an appointment
              </Link>
              {site.mapUrl && (
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  Get directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </>
  );
}
