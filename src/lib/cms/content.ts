import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  CLINICS,
  DOCTORS,
  FAQS,
  GALLERY,
  HERO_SLIDES,
  SETTINGS_DEFAULTS,
  type Feature,
  type ServiceGroup,
} from "@/lib/seed";

// ---------------------------------------------------------------
// Public content, read from Supabase (published rows only).
// The built-in content in src/lib/seed.ts is the fallback if the
// database isn't configured or can't be reached, so the site never
// goes blank.
// ---------------------------------------------------------------

type Row = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));
const arr = (v: unknown) => (Array.isArray(v) ? v.map(String).map((x) => x.trim()).filter(Boolean) : []);
const splitLines = (v: unknown) =>
  (Array.isArray(v) ? v.map(String) : s(v).split("\n")).map((x) => x.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);

async function readTable<T>(
  table: string,
  order: [string, boolean][],
  map: (row: Row) => T,
  fallback: () => T[]
): Promise<T[]> {
  if (!isSupabaseConfigured) return fallback();
  try {
    let query = createPublicClient().from(table).select("*").eq("is_published", true);
    for (const [column, ascending] of order) query = query.order(column, { ascending });
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(map);
  } catch (error) {
    console.error(`[cms] could not load "${table}", using built-in content:`, (error as Error).message);
    return fallback();
  }
}

export const initials = (name: string) =>
  name
    .replace(/^(dr|prof)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

// ---------- clinics ----------
export type Clinic = {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  tagline: string;
  summary: string;
  body: string;
  image: string;
  cardImage: string;
  highlights: string[];
  serviceGroups: ServiceGroup[];
  features: Feature[];
  phone: string;
  seoTitle: string;
  seoDescription: string;
};

function mapGroups(v: unknown): ServiceGroup[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((g) => {
      const o = (g ?? {}) as Row;
      return { section: s(o.section), title: s(o.title), description: s(o.description), items: splitLines(o.items) };
    })
    .filter((g) => g.title || g.items.length);
}

function mapFeatures(v: unknown): Feature[] {
  if (!Array.isArray(v)) return [];
  return v.map((f) => ({ title: s((f as Row)?.title), text: s((f as Row)?.text) })).filter((f) => f.title);
}

export async function getClinics() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  return readTable<Clinic>(
    "clinics",
    [["sort_order", true], ["name", true]],
    (r) => ({
      slug: s(r.slug),
      name: s(r.name),
      shortName: s(r.short_name) || s(r.name),
      icon: s(r.icon) || "stethoscope",
      tagline: s(r.tagline),
      summary: s(r.summary),
      body: s(r.body),
      image: s(r.image_url),
      cardImage: s(r.card_image_url) || s(r.image_url),
      highlights: arr(r.highlights),
      serviceGroups: mapGroups(r.service_groups),
      features: mapFeatures(r.features),
      phone: s(r.phone),
      seoTitle: s(r.seo_title),
      seoDescription: s(r.seo_description),
    }),
    () =>
      CLINICS.map((c) => ({
        slug: c.slug,
        name: c.name,
        shortName: c.short_name,
        icon: c.icon,
        tagline: c.tagline,
        summary: c.summary,
        body: c.body ?? "",
        image: c.image_url ?? "",
        cardImage: c.card_image_url || c.image_url || "",
        highlights: c.highlights,
        serviceGroups: c.service_groups,
        features: c.features ?? [],
        phone: "",
        seoTitle: c.seo_title ?? "",
        seoDescription: c.seo_description ?? "",
      }))
  );
}

export async function getClinic(slug: string) {
  return (await getClinics()).find((c) => c.slug === slug);
}

// ---------- doctors ----------
export type Doctor = {
  slug: string;
  name: string;
  title: string;
  clinicSlug: string;
  experience: string;
  languages: string;
  image: string;
  imagePosition: "top" | "center";
  summary: string;
  credentials: string[];
  highlights: string[];
  bio: string;
  initials: string;
  seoTitle: string;
  seoDescription: string;
};

export async function getDoctors() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  return readTable<Doctor>(
    "doctors",
    [["sort_order", true], ["name", true]],
    (r) => ({
      slug: s(r.slug),
      name: s(r.name),
      title: s(r.title),
      clinicSlug: s(r.clinic_slug),
      experience: s(r.experience),
      languages: s(r.languages),
      image: s(r.image_url),
      imagePosition: s(r.image_position) === "center" ? "center" : "top",
      summary: s(r.summary),
      credentials: arr(r.credentials),
      highlights: arr(r.highlights),
      bio: s(r.bio),
      initials: initials(s(r.name)),
      seoTitle: s(r.seo_title),
      seoDescription: s(r.seo_description),
    }),
    () =>
      DOCTORS.map((d) => ({
        slug: d.slug,
        name: d.name,
        title: d.title,
        clinicSlug: d.clinic_slug,
        experience: d.experience,
        languages: d.languages,
        image: d.image_url ?? "",
        imagePosition: "top" as const,
        summary: d.summary,
        credentials: d.credentials,
        highlights: d.highlights,
        bio: d.bio ?? "",
        initials: initials(d.name),
        seoTitle: d.seo_title ?? "",
        seoDescription: d.seo_description ?? "",
      }))
  );
}

export async function getDoctor(slug: string) {
  return (await getDoctors()).find((d) => d.slug === slug);
}

// ---------- hero gallery ----------
export type HeroCard = { src: string; title: string; caption: string; href: string };

export async function getHeroCards() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  const fallback = () => HERO_SLIDES.map((h) => ({ src: h.image_url, title: h.title, caption: h.caption, href: h.link_url }));
  const cards = await readTable<HeroCard>(
    "hero_slides",
    [["sort_order", true]],
    (r) => ({ src: s(r.image_url), title: s(r.title), caption: s(r.caption), href: s(r.link_url) }),
    fallback
  );
  const usable = cards.filter((c) => c.src);
  return usable.length ? usable : fallback();
}

// ---------- gallery ----------
export type GalleryPhoto = { src: string; alt: string; category: string; showOnHome: boolean };

export async function getGallery() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  return readTable<GalleryPhoto>(
    "gallery_images",
    [["sort_order", true]],
    (r) => ({ src: s(r.image_url), alt: s(r.alt), category: s(r.category), showOnHome: r.show_on_home === true }),
    () => GALLERY.map((g) => ({ src: g.image_url, alt: g.alt, category: g.category, showOnHome: g.show_on_home }))
  );
}

// ---------- testimonials ----------
export type Testimonial = { name: string; clinic: string; rating: number; text: string; initials: string };

export async function getTestimonials() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  return readTable<Testimonial>(
    "testimonials",
    [["sort_order", true]],
    (r) => ({
      name: s(r.name),
      clinic: s(r.clinic),
      rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
      text: s(r.text),
      initials: initials(s(r.name)),
    }),
    () => []
  );
}

// ---------- FAQs ----------
export type Faq = { question: string; answer: string; category: string };

export async function getFaqs() {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  return readTable<Faq>(
    "faqs",
    [["sort_order", true]],
    (r) => ({ question: s(r.question), answer: s(r.answer), category: s(r.category) }),
    () => FAQS
  );
}

// ---------- settings ----------
/** Raw saved settings (only keys that were saved in the admin). */
export async function getSettings(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("days");
  cacheTag("cms");
  if (!isSupabaseConfigured) return {};
  try {
    const { data, error } = await createPublicClient().from("site_settings").select("key, value");
    if (error) throw error;
    return Object.fromEntries((data ?? []).map((r) => [r.key, r.value ?? ""]));
  } catch (error) {
    console.error("[cms] could not load settings:", (error as Error).message);
    return {};
  }
}

const digits = (v: string) => v.replace(/\D/g, "");

/** Settings merged over the built-in defaults, ready for display. */
export async function getSite() {
  const saved = await getSettings();
  // A saved empty value means "hide" for optional fields, but never blanks the essentials.
  const get = (key: string, { required = false } = {}) => {
    const v = saved[key];
    if (v === undefined) return SETTINGS_DEFAULTS[key] ?? "";
    return v.trim() || (required ? SETTINGS_DEFAULTS[key] ?? "" : "");
  };
  const phone = get("site_phone", { required: true });
  const whatsapp = get("site_whatsapp") || phone;
  return {
    name: get("site_name", { required: true }),
    phone,
    phoneHref: `tel:+${digits(phone)}`,
    whatsapp,
    whatsappHref: `https://wa.me/${digits(whatsapp)}`,
    email: get("site_email"),
    address: get("site_address", { required: true }),
    mapUrl: get("map_url"),
    hours: {
      weekday: get("working_hours_weekday", { required: true }),
      saturday: get("working_hours_saturday", { required: true }),
      sunday: get("working_hours_sunday", { required: true }),
    },
    hero: {
      badge: get("hero_badge"),
      title: get("hero_title", { required: true }),
      highlight: get("hero_highlight"),
      text: get("hero_text", { required: true }),
    },
    announcement: get("announcement"),
    about: { title: get("about_title", { required: true }), text: get("about_text", { required: true }) },
    bookingNotifyEmail: get("booking_notify_email"),
    socials: {
      instagram: get("instagram_url"),
      facebook: get("facebook_url"),
      linkedin: get("linkedin_url"),
      youtube: get("youtube_url"),
    },
    verification: get("google_site_verification"),
  };
}

export type Site = Awaited<ReturnType<typeof getSite>>;
