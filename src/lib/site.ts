/** Public base URL (set NEXT_PUBLIC_SITE_URL once the domain is confirmed). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const SITE_NAME = "International Medical Center";
export const SITE_TAGLINE = "An American Healthcare Institution";
export const DEFAULT_DESCRIPTION =
  "International Medical Center in Dar es Salaam: gynecology, dermatology & aesthetics, dental, orthopedics, cardiology and gastroenterology clinics with an on-site laboratory. Book an appointment online.";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
