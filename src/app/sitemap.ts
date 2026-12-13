import type { MetadataRoute } from "next";
import { getClinics, getDoctors } from "@/lib/cms/content";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [clinics, doctors] = await Promise.all([getClinics(), getDoctors()]);
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/book", 0.9),
    page("/clinics", 0.9),
    ...clinics.map((c) => page(`/clinics/${c.slug}`, 0.8)),
    page("/doctors", 0.8),
    ...doctors.map((d) => page(`/doctors/${d.slug}`, 0.7)),
    page("/lab-tests", 0.8),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/privacy", 0.2, "yearly"),
  ];
}
