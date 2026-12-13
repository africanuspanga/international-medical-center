import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/site/page-hero";
import { SearchPage } from "@/components/search/search-page";

export const metadata: Metadata = {
  title: "Search",
  description: "Search International Medical Center for a doctor, clinic, treatment or laboratory test.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Search", href: "/search" }]} title="Search" text="Find a doctor, clinic, treatment or laboratory test." />
      <section className="container-x max-w-3xl pb-20 pt-10 lg:pb-28">
        <Suspense fallback={<div className="h-14 animate-pulse rounded-xl bg-navy-50" />}>
          <SearchPage />
        </Suspense>
      </section>
    </>
  );
}
