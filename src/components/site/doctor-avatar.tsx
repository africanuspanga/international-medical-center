import Image from "next/image";
import type { Doctor } from "@/lib/cms/content";

export function DoctorAvatar({ doctor, sizes, className = "", priority }: { doctor: Doctor; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-navy-100 via-sky-tint to-navy-50 ${className}`}>
      {doctor.image ? (
        <Image
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition duration-700 group-hover:scale-[1.03] ${doctor.imagePosition === "center" ? "object-center" : "object-top"}`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="text-[clamp(2.5rem,7vw,4.5rem)] font-semibold tracking-tight text-navy-700/80">{doctor.initials}</span>
          <svg className="absolute bottom-0 right-0 h-2/3 w-2/3 text-navy-200/60" viewBox="0 0 100 100" fill="none">
            <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="100" r="50" stroke="currentColor" strokeWidth="1" />
            <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      )}
    </div>
  );
}
