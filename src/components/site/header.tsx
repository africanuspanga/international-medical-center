import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { getClinics, getSite } from "@/lib/cms/content";
import { HeaderNav } from "./header-nav";

export async function Header() {
  const [site, clinics] = await Promise.all([getSite(), getClinics()]);
  const navClinics = clinics.map((c) => ({ slug: c.slug, name: c.shortName, icon: c.icon, tagline: c.tagline }));
  const firstLine = site.address.split("\n")[0].replace(/,\s*$/, "");

  return (
    <>
      <div className="bg-navy-950 text-[0.8125rem] text-navy-100">
        <div className="container-x flex h-10 items-center justify-between gap-4">
          {site.announcement ? (
            <p className="truncate font-medium text-white">{site.announcement}</p>
          ) : (
            <div className="hidden items-center gap-6 md:flex">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-navy-300" aria-hidden="true" />
                {firstLine}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-navy-300" aria-hidden="true" />
                Mon–Fri {site.hours.weekday} · Sat {site.hours.saturday}
              </span>
            </div>
          )}
          <div className="ml-auto flex items-center gap-5">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 font-semibold text-white hover:text-navy-200">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {site.phone}
            </a>
            <Link href="/contact" className="hidden hover:text-white sm:inline">
              Contact
            </Link>
          </div>
        </div>
      </div>
      <HeaderNav clinics={navClinics} phone={site.phone} phoneHref={site.phoneHref} whatsappHref={site.whatsappHref} />
    </>
  );
}
