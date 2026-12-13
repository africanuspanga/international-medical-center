import Link from "next/link";
import type { Doctor } from "@/lib/cms/content";
import { DoctorAvatar } from "./doctor-avatar";

export function DoctorCard({ doctor, clinicName }: { doctor: Doctor; clinicName?: string }) {
  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-navy-300"
      aria-label={`${doctor.name}, ${doctor.title}`}
    >
      {doctor.image && (
        <DoctorAvatar doctor={doctor} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3.6]" />
      )}
      <div className="flex flex-1 flex-col p-6">
        {doctor.image ? (
          <>
            {clinicName && <p className="text-xs font-semibold text-brand-red">{clinicName}</p>}
            <h3 className="mt-1.5 text-lg font-semibold leading-snug">{doctor.name}</h3>
          </>
        ) : (
          /* No portrait yet: lead with a clear name badge, never a blank photo box */
          <div className="flex items-center gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-800 text-base font-semibold tracking-wide text-white"
              aria-hidden="true"
            >
              {doctor.initials}
            </span>
            <div className="min-w-0">
              {clinicName && <p className="text-xs font-semibold text-brand-red">{clinicName}</p>}
              <h3 className="mt-0.5 text-lg font-semibold leading-snug">{doctor.name}</h3>
            </div>
          </div>
        )}
        <p className={`${doctor.image ? "mt-1" : "mt-4"} pb-6 text-sm leading-relaxed text-muted`}>{doctor.title}</p>
        {(doctor.experience || doctor.languages) && (
          <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4 text-[0.8125rem]">
            {doctor.experience && (
              <div>
                <dt className="text-navy-400">Experience</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-navy-900">{doctor.experience}</dd>
              </div>
            )}
            {doctor.languages && (
              <div>
                <dt className="text-navy-400">Languages</dt>
                <dd className="mt-0.5 font-medium text-navy-900">
                  {doctor.languages
                    .split(/[;,]/)
                    .map((l) => l.replace(/\(.*\)/, "").trim())
                    .filter(Boolean)
                    .join(", ")}
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </Link>
  );
}
