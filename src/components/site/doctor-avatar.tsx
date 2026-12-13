import Image from "next/image";
import type { Doctor } from "@/lib/cms/content";

export function DoctorAvatar({ doctor, sizes, className = "", priority }: { doctor: Doctor; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-navy-50 ${className}`}>
      {doctor.image ? (
        <Image
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${doctor.imagePosition === "center" ? "object-center" : "object-top"}`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="text-[clamp(2.5rem,7vw,4.5rem)] font-semibold tracking-tight text-navy-300">{doctor.initials}</span>
        </div>
      )}
    </div>
  );
}
