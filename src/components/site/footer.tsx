import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getClinics, getSite } from "@/lib/cms/content";
import { SocialIcon } from "./social-icon";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const SISTERS = [
  { name: "International Eye Hospital", href: "https://www.internationaleyehospital.com" },
  { name: "Hope IVF", href: "https://www.hopeivf.co.tz" },
];

export async function Footer() {
  const [site, clinics] = await Promise.all([getSite(), getClinics()]);
  const socials = Object.entries(site.socials).filter(([, url]) => url) as [string, string][];

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Link href="/" aria-label="International Medical Center — home" className="inline-block">
            <Image src="/brand/icm-logo-reverse.svg" alt="International Medical Center" width={2732} height={1000} className="h-14 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-navy-300">
            Specialist clinics and an on-site laboratory under one roof at Tropical Center, Dar es Salaam.
          </p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:bg-white/10"
                >
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Clinics</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {clinics.map((c) => (
              <li key={c.slug}>
                <Link href={`/clinics/${c.slug}`} className="transition hover:text-white">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Patients</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/book" className="transition hover:text-white">Book an appointment</Link></li>
            <li><Link href="/doctors" className="transition hover:text-white">Find a doctor</Link></li>
            <li><Link href="/lab-tests" className="transition hover:text-white">Laboratory tests</Link></li>
            <li><Link href="/about" className="transition hover:text-white">About us</Link></li>
            <li><Link href="/contact" className="transition hover:text-white">Contact & directions</Link></li>
            <li><Link href="/privacy" className="transition hover:text-white">Privacy</Link></li>
          </ul>
          <h2 className="mt-8 text-sm font-semibold text-white">Our family</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SISTERS.map((s) => (
              <li key={s.name}>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 transition hover:text-white">
                    {s.name} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span>{s.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Visit us</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
              <span className="whitespace-pre-line">{site.address}</span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
              <span>
                Mon–Fri: {site.hours.weekday}
                <br />
                Saturday: {site.hours.saturday}
                <br />
                Sunday: {site.hours.sunday}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
              <a href={site.phoneHref} className="font-semibold text-white hover:underline">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp us</a>
            </li>
            {site.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-navy-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> International Medical Center · An American Healthcare Institution
          </p>
          <p>In an emergency, call 112 or go to the nearest emergency department.</p>
        </div>
      </div>
    </footer>
  );
}
