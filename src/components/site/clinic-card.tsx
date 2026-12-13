import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Clinic } from "@/lib/cms/content";
import { ClinicIcon } from "./clinic-icon";

export function ClinicCard({ clinic }: { clinic: Clinic }) {
  return (
    <Link
      href={`/clinics/${clinic.slug}`}
      className="card group relative flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-[var(--shadow-lift)] sm:p-7"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-tint text-navy-700 transition group-hover:bg-navy-800 group-hover:text-white">
          <ClinicIcon name={clinic.icon} className="h-6 w-6" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-navy-700 transition group-hover:border-navy-800 group-hover:bg-navy-800 group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <h3 className="mt-6 text-lg font-semibold">{clinic.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{clinic.tagline}</p>
      {clinic.highlights.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5 pt-1">
          {clinic.highlights.slice(0, 3).map((h) => (
            <li key={h} className="chip">
              {h}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
