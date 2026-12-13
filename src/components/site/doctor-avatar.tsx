import Image from "next/image";
import type { Doctor } from "@/lib/cms/content";

export function DoctorAvatar({ doctor, sizes, className = "", priority }: { doctor: Doctor; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`@container relative overflow-hidden bg-navy-50 ${className}`}>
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
        // Portrait slot until a photo is uploaded in the admin: same frame, initials in the middle.
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="flex aspect-square w-[34%] max-w-44 items-center justify-center rounded-full bg-navy-800 text-[clamp(1.25rem,11cqw,3.25rem)] font-semibold tracking-wide text-white">
            {doctor.initials}
          </span>
        </div>
      )}
    </div>
  );
}
