import { getClinics, getDoctors, getFaqs } from "@/lib/cms/content";

export type SearchKind = "Clinic" | "Doctor" | "Treatment" | "Lab test" | "Question" | "Page";

export type SearchEntry = {
  kind: SearchKind;
  title: string;
  /** One short line shown under the title. */
  meta: string;
  href: string;
  /** Extra words that should find this entry but are not shown. */
  terms: string;
};

/** Everyday words patients type, mapped to the clinic that treats them. */
const CLINIC_TERMS: Record<string, string> = {
  gynecology: "gynaecology gynecologist women woman pregnancy pregnant antenatal delivery period menses fertility ovary uterus obstetrics",
  "dermatology-aesthetics": "skin dermatologist acne hair loss scars botox filler laser beauty cosmetic aesthetic",
  dental: "dentist teeth tooth gums braces implant whitening orthodontist",
  orthopedics: "orthopaedics bone bones joint joints knee hip back spine fracture sports injury",
  laboratory: "lab blood test tests check-up checkup sample screening",
  cardiology: "heart cardiologist chest pain blood pressure hypertension ecg echo",
  gastroenterology: "stomach gut bowel liver digestion endoscopy colonoscopy gastroscopy ulcer hepatitis weight",
};

const PAGES: SearchEntry[] = [
  { kind: "Page", title: "Book an appointment", meta: "Request a time online", href: "/book", terms: "booking appointment schedule reserve visit" },
  { kind: "Page", title: "Contact us", meta: "Phone, WhatsApp, address and map", href: "/contact", terms: "phone call whatsapp email address location directions map hours opening" },
  { kind: "Page", title: "About International Medical Center", meta: "Who we are", href: "/about", terms: "about us history sister hospitals eye hospital hope ivf" },
  { kind: "Page", title: "All doctors", meta: "Our specialists", href: "/doctors", terms: "doctors specialists consultants team" },
  { kind: "Page", title: "All clinics", meta: "Specialties and services", href: "/clinics", terms: "clinics services departments specialties" },
  { kind: "Page", title: "Laboratory tests", meta: "Check-up panels and specialty tests", href: "/lab-tests", terms: "lab tests price list panels" },
  { kind: "Page", title: "Privacy policy", meta: "How we use your information", href: "/privacy", terms: "privacy data policy" },
];

export async function getSearchIndex(): Promise<SearchEntry[]> {
  const [clinics, doctors, faqs] = await Promise.all([getClinics(), getDoctors(), getFaqs()]);
  const clinicName = (slug: string) => clinics.find((c) => c.slug === slug)?.shortName ?? "";
  const out: SearchEntry[] = [];

  for (const c of clinics) {
    out.push({
      kind: "Clinic",
      title: c.name,
      meta: c.tagline,
      href: `/clinics/${c.slug}`,
      terms: [c.shortName, c.highlights.join(" "), CLINIC_TERMS[c.slug] ?? ""].join(" "),
    });
    const isLab = c.slug === "laboratory";
    const seen = new Set<string>();
    for (const g of c.serviceGroups) {
      for (const item of g.items) {
        const key = item.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(
          isLab
            ? { kind: "Lab test", title: item, meta: g.title, href: `/lab-tests?q=${encodeURIComponent(item)}`, terms: g.title }
            : { kind: "Treatment", title: item, meta: `${c.shortName} · ${g.title}`, href: `/clinics/${c.slug}`, terms: `${g.title} ${g.section}` },
        );
      }
    }
  }

  for (const d of doctors) {
    const clinic = clinicName(d.clinicSlug);
    out.push({
      kind: "Doctor",
      title: d.name,
      meta: [clinic, d.title].filter(Boolean).join(" · "),
      href: `/doctors/${d.slug}`,
      terms: [d.languages, d.highlights.join(" "), CLINIC_TERMS[d.clinicSlug] ?? ""].join(" "),
    });
  }

  for (const f of faqs) {
    out.push({ kind: "Question", title: f.question, meta: f.answer.slice(0, 110) + (f.answer.length > 110 ? "…" : ""), href: "/#faq-title", terms: f.answer });
  }

  return [...out, ...PAGES];
}
