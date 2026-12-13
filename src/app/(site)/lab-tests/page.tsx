import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { LabSearch } from "@/components/lab/lab-search";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { getClinic, getSite } from "@/lib/cms/content";

export const metadata: Metadata = {
  title: "Laboratory Tests & Check-up Panels",
  description:
    "Search 120+ laboratory tests at International Medical Center, Dar es Salaam: whole-body check-ups, diabetic, hormonal, liver, kidney, fertility and infection screening.",
  alternates: { canonical: "/lab-tests" },
};

export default async function LabTestsPage() {
  const [lab, site] = await Promise.all([getClinic("laboratory"), getSite()]);
  if (!lab) notFound();
  const total = lab.serviceGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Lab Tests", href: "/lab-tests" }]}
        eyebrow="On-site laboratory"
        title="Laboratory tests & check-up panels"
        text={`${total} tests and panels processed on site — from routine blood counts to hormones, fertility and infection screening.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/book?clinic=laboratory" className="btn-red min-h-12">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book a test
          </Link>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-soft min-h-12">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask about a test
          </a>
        </div>
      </PageHero>
      <section className="container-x pb-8">
        <LabSearch groups={lab.serviceGroups} />
      </section>
      <CtaBand clinic="laboratory" title="Need a check-up?" text="Book a time for your tests. Some panels need fasting — our team will let you know when they confirm." />
    </>
  );
}
