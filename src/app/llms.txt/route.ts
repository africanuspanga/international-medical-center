import { getClinics, getDoctors, getFaqs, getSite } from "@/lib/cms/content";
import { absoluteUrl, SITE_TAGLINE } from "@/lib/site";

// A plain-text summary for AI assistants (https://llmstxt.org).
export async function GET() {
  const [site, clinics, doctors, faqs] = await Promise.all([getSite(), getClinics(), getDoctors(), getFaqs()]);
  const clinicName = (slug: string) => clinics.find((c) => c.slug === slug)?.name ?? "";
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} (ICM) — ${SITE_TAGLINE}. Specialist clinics and an on-site laboratory at Tropical Center, New Bagamoyo Road, Dar es Salaam, Tanzania. Appointments can be requested online at ${absoluteUrl("/book")} and are confirmed by phone or WhatsApp.`,
    "",
    "## Contact",
    `- Phone / WhatsApp: ${site.phone}`,
    ...(site.email ? [`- Email: ${site.email}`] : []),
    `- Address: ${site.address.replace(/\n/g, " ")}`,
    `- Hours: Mon–Fri ${site.hours.weekday}; Saturday ${site.hours.saturday}; Sunday ${site.hours.sunday}`,
    `- Book online: ${absoluteUrl("/book")}`,
    "",
    "## Clinics",
    ...clinics.map((c) => `- [${c.name}](${absoluteUrl(`/clinics/${c.slug}`)}): ${c.summary || c.tagline}`),
    "",
    "## Doctors",
    ...doctors.map((d) => `- [${d.name}](${absoluteUrl(`/doctors/${d.slug}`)}): ${d.title}${clinicName(d.clinicSlug) ? `, ${clinicName(d.clinicSlug)}` : ""}${d.experience ? `. ${d.experience} experience` : ""}${d.languages ? `. Languages: ${d.languages}` : ""}`),
    "",
    "## Laboratory",
    `- [Searchable list of laboratory tests and check-up panels](${absoluteUrl("/lab-tests")})`,
    "",
    "## Frequently asked questions",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Sister hospitals",
    "- [International Eye Hospital](https://www.internationaleyehospital.com)",
    "- [Hope IVF](https://www.hopeivf.co.tz)",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
