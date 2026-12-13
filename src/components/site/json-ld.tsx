import { getClinics, getSite } from "@/lib/cms/content";
import { absoluteUrl, SITE_NAME, SITE_TAGLINE, SITE_URL, DEFAULT_DESCRIPTION } from "@/lib/site";
import { parseHours, toValue } from "@/lib/slots";

/** Renders JSON-LD safely (escapes "<" so content can't close the script tag). */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const SPECIALTY: Record<string, string> = {
  gynecology: "Gynecologic",
  "dermatology-aesthetics": "Dermatology",
  dental: "Dentistry",
  orthopedics: "Musculoskeletal",
  laboratory: "LaboratoryScience",
  cardiology: "Cardiovascular",
  gastroenterology: "Gastroenterologic",
};

function openingHours(hours: { weekday: string; saturday: string; sunday: string }) {
  const spec = (days: string[], text: string) => {
    const r = parseHours(text);
    return r ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: toValue(r[0]), closes: toValue(r[1]) }] : [];
  };
  return [
    ...spec(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], hours.weekday),
    ...spec(["Saturday"], hours.saturday),
    ...spec(["Sunday"], hours.sunday),
  ];
}

export async function organizationData() {
  const [site, clinics] = await Promise.all([getSite(), getClinics()]);
  const lines = site.address.split("\n").map((l) => l.replace(/,\s*$/, "").trim());
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "MedicalOrganization"],
    "@id": `${SITE_URL}/#organization`,
    name: site.name || SITE_NAME,
    alternateName: ["ICM", "International Medical Center Dar es Salaam"],
    slogan: SITE_TAGLINE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    logo: absoluteUrl("/brand/icm-logo.png"),
    image: absoluteUrl("/images/reception-wide.jpg"),
    telephone: site.phone,
    email: site.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: lines[0],
      postOfficeBoxNumber: lines.find((l) => /p\.?\s*o\.?\s*box/i.test(l))?.replace(/.*box\s*/i, "").replace(/,.*/, ""),
      addressLocality: "Dar es Salaam",
      addressCountry: "TZ",
    },
    hasMap: site.mapUrl || undefined,
    openingHoursSpecification: openingHours(site.hours),
    medicalSpecialty: clinics.map((c) => SPECIALTY[c.slug]).filter(Boolean),
    availableService: clinics.flatMap((c) => c.highlights.slice(0, 5).map((h) => ({ "@type": "MedicalProcedure", name: h }))),
    department: clinics.map((c) => ({
      "@type": "MedicalClinic",
      name: `${c.name}, ${site.name || SITE_NAME}`,
      url: absoluteUrl(`/clinics/${c.slug}`),
      medicalSpecialty: SPECIALTY[c.slug],
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: absoluteUrl("/book"), actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
      result: { "@type": "MedicalAppointment" },
    },
    sameAs: Object.values(site.socials).filter(Boolean),
    knowsLanguage: ["en", "ar", "ru", "tr"],
    areaServed: { "@type": "City", name: "Dar es Salaam" },
  };
}

export async function OrganizationJsonLd() {
  return (
    <>
      <JsonLd data={await organizationData()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: SITE_NAME,
          publisher: { "@id": `${SITE_URL}/#organization` },
          potentialAction: {
            "@type": "SearchAction",
            target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
            "query-input": "required name=search_term_string",
          },
        }}
      />
    </>
  );
}
