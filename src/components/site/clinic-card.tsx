import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Clinic } from "@/lib/cms/content";
import { ClinicIcon } from "./clinic-icon";

/** A clinic in the directory: number, name, what it treats. */
export function ClinicCard({ clinic, index }: { clinic: Clinic; index?: number }) {
  return (
    <Link
      href={`/clinics/${clinic.slug}`}
      className="card group flex h-full flex-col p-6 transition-colors hover:border-navy-300 hover:bg-navy-50/40"
    >
      <div className="flex items-center justify-between text-navy-400">
        {index !== undefined ? (
          <span className="text-sm font-medium tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        ) : (
          <span />
        )}
        <ClinicIcon name={clinic.icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-8 text-lg font-semibold leading-snug">{clinic.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{clinic.tagline}</p>
      {clinic.highlights.length > 0 && (
        <p className="mt-4 text-[0.8125rem] leading-relaxed text-navy-500">{clinic.highlights.slice(0, 3).join(" · ")}</p>
      )}
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy-800">
        View clinic
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
      </span>
    </Link>
  );
}
