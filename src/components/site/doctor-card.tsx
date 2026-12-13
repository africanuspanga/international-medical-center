import Link from "next/link";
import { Languages } from "lucide-react";
import type { Doctor } from "@/lib/cms/content";
import { DoctorAvatar } from "./doctor-avatar";

export function DoctorCard({ doctor, clinicName }: { doctor: Doctor; clinicName?: string }) {
  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
      aria-label={`${doctor.name} — ${doctor.title}`}
    >
      <DoctorAvatar doctor={doctor} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw" className="aspect-[4/3.6]" />
      <div className="flex flex-1 flex-col p-6">
        {clinicName && <p className="text-xs font-semibold text-brand-red">{clinicName}</p>}
        <h3 className="mt-1.5 text-lg font-semibold leading-snug">{doctor.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{doctor.title}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {doctor.experience && <span className="chip">{doctor.experience} experience</span>}
          {doctor.languages && (
            <span className="chip">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              {doctor.languages.split(/[;,]/)[0].replace(/\(.*\)/, "").trim()}
              {doctor.languages.split(/[;,]/).length > 1 ? ` +${doctor.languages.split(/[;,]/).length - 1}` : ""}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
