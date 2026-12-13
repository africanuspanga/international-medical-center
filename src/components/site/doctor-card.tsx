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
      <DoctorAvatar doctor={doctor} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3.6] border-b border-line" />
      <div className="flex flex-1 flex-col p-6">
        {clinicName && <p className="text-xs font-semibold text-brand-red">{clinicName}</p>}
        <h3 className={`${clinicName ? "mt-1.5" : ""} text-lg font-semibold leading-snug`}>{doctor.name}</h3>
        <p className="mt-1 pb-6 text-sm leading-relaxed text-muted">{doctor.title}</p>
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
