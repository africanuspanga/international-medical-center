import type { Metadata } from "next";
import { ClinicCard } from "@/components/site/clinic-card";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { getClinics } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Clinics & Services",
  description:
    "Gynecology, dermatology & aesthetics, dental, orthopedics, cardiology, gastroenterology and an on-site laboratory at International Medical Center, Dar es Salaam.",
  alternates: { canonical: "/clinics" },
};

export default async function ClinicsPage() {
  const clinics = await getClinics();
  return (
    <>
      <PageHero
        crumbs={[{ name: "Clinics", href: "/clinics" }]}
        eyebrow="Clinics & services"
        title="Specialist clinics under one roof"
        text="Choose a clinic to see the conditions we treat, the procedures we offer and the specialists who will look after you."
      />
      <section className="pb-8 pt-4">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clinics.map((c, i) => (
            <ClinicCard key={c.slug} clinic={c} index={i} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
