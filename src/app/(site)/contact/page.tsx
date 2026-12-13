import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { getSite } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Contact International Medical Center at Tropical Center, New Bagamoyo Road, Dar es Salaam. Call, WhatsApp or send us a message. Opening hours and directions.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const site = await getSite();
  const mapQuery = encodeURIComponent("Tropical Center, New Bagamoyo Road, Dar es Salaam, Tanzania");
  const directions = site.mapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const cards = [
    { icon: Phone, title: "Call us", value: site.phone, href: site.phoneHref },
    { icon: MessageCircle, title: "WhatsApp", value: site.whatsapp, href: site.whatsappHref, external: true },
    ...(site.email ? [{ icon: Mail, title: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Get in touch"
        title="We’re here to help"
        text="Call or WhatsApp us for appointments and questions, or send a message and we’ll reply during opening hours."
      />

      <section className="container-x pb-20 lg:pb-28">
        <div className={`grid gap-4 ${cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {cards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="card group flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-tint text-navy-700 transition group-hover:bg-navy-800 group-hover:text-white">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{c.title}</span>
                <span className="block truncate font-semibold text-navy-900">{c.value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">Send us a message</h2>
            <p className="mt-1.5 text-muted">Want to book? The quickest way is our <a href="/book" className="font-semibold text-navy-800 underline underline-offset-4">online booking</a>.</p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative min-h-72 flex-1 overflow-hidden rounded-[var(--radius-card)] border border-line bg-navy-50">
              <iframe
                title="Map showing International Medical Center at Tropical Center, Dar es Salaam"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="card p-6">
              <ul className="space-y-5 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <span className="whitespace-pre-line leading-relaxed text-navy-800">{site.address}</span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-navy-800">
                    <dt>Mon–Fri</dt>
                    <dd className="font-medium">{site.hours.weekday}</dd>
                    <dt>Saturday</dt>
                    <dd className="font-medium">{site.hours.saturday}</dd>
                    <dt>Sunday</dt>
                    <dd className="font-medium">{site.hours.sunday}</dd>
                  </dl>
                </li>
              </ul>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full">
                Get directions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
