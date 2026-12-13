import type { Collection, Field, SettingGroup } from "./types";

// ---------------------------------------------------------------
// International Medical Center — what the admin can manage.
// Each collection maps to a Supabase table (see supabase/migrations).
// ---------------------------------------------------------------

export const SITE_ADMIN = {
  name: "International Medical Center",
  short: "ICM",
  logo: "/brand/icm-globe.svg",
  accent: "#d02c32",
  accentDark: "#ad1f25",
  sidebar: "#1f2a52",
};

/** Icons a clinic can use (rendered by components/site/clinic-icon.tsx). */
export const CLINIC_ICONS = ["venus", "droplets", "tooth", "bone", "microscope", "heart-pulse", "stomach", "stethoscope"];

/** Clinic slugs offered when linking a doctor to a clinic. */
export const CLINIC_SLUGS = [
  "gynecology",
  "dermatology-aesthetics",
  "dental",
  "orthopedics",
  "laboratory",
  "cardiology",
  "gastroenterology",
];

const publish: Field = {
  name: "is_published",
  label: "Published",
  type: "boolean",
  help: "Unpublished items are hidden from the website.",
  defaultValue: true,
  half: true,
};

const order: Field = {
  name: "sort_order",
  label: "Display order",
  type: "number",
  help: "Lower numbers appear first.",
  defaultValue: 0,
  half: true,
};

const seo: Field[] = [
  { name: "seo_title", label: "SEO title", type: "text", help: "Browser tab / Google title. Leave empty to use the name.", half: true },
  { name: "seo_description", label: "SEO description", type: "textarea", rows: 2, help: "Shown in Google search results (about 150 characters)." },
];

export const COLLECTIONS: Collection[] = [
  {
    key: "clinics",
    table: "clinics",
    label: "Clinics",
    singular: "Clinic",
    icon: "Building",
    description: "Each specialty clinic: its page (/clinics/…), its card on the home page and its services.",
    titleField: "name",
    subtitleField: "tagline",
    imageField: "card_image_url",
    columns: [
      { name: "slug", label: "Address" },
      { name: "sort_order", label: "Order" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    viewPath: "/clinics/{slug}",
    searchFields: ["name", "tagline", "slug"],
    fields: [
      { name: "name", label: "Clinic name", type: "text", required: true, placeholder: "Gynecology Clinic" },
      { name: "slug", label: "URL slug", type: "slug", from: "name", required: true, help: "Page address: /clinics/your-slug. Changing it breaks old links." },
      { name: "short_name", label: "Short name", type: "text", half: true, placeholder: "Gynecology", help: "Used in menus and the booking form." },
      { name: "icon", label: "Icon", type: "select", options: CLINIC_ICONS, half: true, defaultValue: "stethoscope" },
      { name: "tagline", label: "One-line summary", type: "text", required: true, help: "Shown on clinic cards." },
      { name: "summary", label: "Introduction", type: "textarea", rows: 4, required: true, help: "The highlighted paragraph at the top of the clinic page." },
      { name: "body", label: "More about this clinic (optional)", type: "markdown", rows: 8, help: "Extra text below the introduction. Blank line = new paragraph; start a line with - for bullets." },
      { name: "image_url", label: "Page photo", type: "image", help: "Large photo at the top of the clinic page (landscape)." },
      { name: "card_image_url", label: "Card photo", type: "image", help: "Photo on the clinic card. Leave empty to use the page photo." },
      { name: "highlights", label: "Key services (card & search)", type: "list", help: "4–6 short items shown on cards. One per line." },
      {
        name: "service_groups",
        label: "Services offered",
        type: "repeater",
        help: "Each block is a group of services, e.g. “Pregnancy & Delivery Care”. Put one service per line.",
        subfields: [
          { name: "section", label: "Section (optional)", type: "text", help: "Groups blocks under a heading, e.g. “Haematology” on the lab page." },
          { name: "title", label: "Group title", type: "text", required: true },
          { name: "description", label: "Short description (optional)", type: "textarea", rows: 2 },
          { name: "items", label: "Services — one per line", type: "textarea", rows: 6 },
        ],
      },
      {
        name: "features",
        label: "Technology & extras (optional)",
        type: "repeater",
        help: "Feature cards, e.g. “3D CBCT Imaging”.",
        subfields: [
          { name: "title", label: "Title", type: "text", required: true },
          { name: "text", label: "Description", type: "textarea", rows: 3 },
        ],
      },
      { name: "phone", label: "Direct phone for this clinic (optional)", type: "text", half: true, help: "Leave empty to use the main number." },
      ...seo,
      order,
      publish,
    ],
  },
  {
    key: "doctors",
    table: "doctors",
    label: "Doctors",
    singular: "Doctor",
    icon: "Stethoscope",
    description: "Specialist profiles on /doctors, each doctor’s page and their clinic page.",
    titleField: "name",
    subtitleField: "title",
    imageField: "image_url",
    columns: [
      { name: "clinic_slug", label: "Clinic" },
      { name: "sort_order", label: "Order" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    viewPath: "/doctors/{slug}",
    searchFields: ["name", "title", "clinic_slug"],
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, placeholder: "Dr. Jane Doe" },
      { name: "slug", label: "URL slug", type: "slug", from: "name", required: true, help: "Profile address: /doctors/your-slug" },
      { name: "title", label: "Title / role", type: "text", required: true, placeholder: "Consultant Gynecologist" },
      { name: "clinic_slug", label: "Clinic", type: "select", options: CLINIC_SLUGS, allowCustom: true, required: true, half: true },
      { name: "experience", label: "Experience", type: "text", half: true, placeholder: "15+ years" },
      { name: "image_url", label: "Photo", type: "image", help: "Portrait photo. Without one, a neat monogram is shown." },
      { name: "image_position", label: "Photo crop", type: "select", options: ["top", "center"], half: true, defaultValue: "top" },
      { name: "languages", label: "Languages", type: "text", half: true, placeholder: "English, Arabic" },
      { name: "summary", label: "Short summary", type: "textarea", rows: 3, help: "Two or three sentences for cards and the top of the profile." },
      { name: "credentials", label: "Qualifications & memberships", type: "list", help: "One per line." },
      { name: "highlights", label: "Profile highlights", type: "list", help: "One per line, e.g. “Former Director of Endoscopy, Seychelles Hospital”." },
      { name: "bio", label: "Full biography (optional)", type: "markdown", rows: 8 },
      ...seo,
      order,
      publish,
    ],
  },
  {
    key: "hero-slides",
    table: "hero_slides",
    label: "Hero Gallery",
    singular: "Hero card",
    icon: "Clapperboard",
    description: "The scrolling photo cards beside the headline at the top of the home page.",
    titleField: "title",
    subtitleField: "caption",
    imageField: "image_url",
    columns: [
      { name: "link_url", label: "Links to" },
      { name: "sort_order", label: "Order" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    searchFields: ["title", "caption"],
    fields: [
      { name: "image_url", label: "Photo", type: "image", required: true, help: "Portrait or square photos look best (about 1200 × 1500)." },
      { name: "title", label: "Label", type: "text", required: true, placeholder: "Dental care", help: "Short label shown on the card." },
      { name: "caption", label: "Caption (optional)", type: "text", placeholder: "3D CBCT imaging on site" },
      { name: "link_url", label: "Link (optional)", type: "url", help: "Where a click goes, e.g. /clinics/dental" },
      order,
      publish,
    ],
  },
  {
    key: "gallery",
    table: "gallery_images",
    label: "Facility Gallery",
    singular: "Photo",
    icon: "Images",
    description: "Photos of the center on the About page and the home page.",
    titleField: "alt",
    subtitleField: "category",
    imageField: "image_url",
    columns: [
      { name: "show_on_home", label: "On home page" },
      { name: "sort_order", label: "Order" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    searchFields: ["alt", "category"],
    fields: [
      { name: "image_url", label: "Photo", type: "image", required: true },
      { name: "alt", label: "Caption", type: "text", required: true },
      { name: "category", label: "Category", type: "select", options: ["Reception", "Clinics", "Equipment", "Laboratory", "Our Team"], allowCustom: true, half: true },
      { name: "show_on_home", label: "Show on the home page", type: "boolean" },
      order,
      publish,
    ],
  },
  {
    key: "testimonials",
    table: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    icon: "Quote",
    description: "Patient stories on the home page. The section stays hidden until you add one.",
    titleField: "name",
    subtitleField: "text",
    columns: [
      { name: "clinic", label: "Clinic" },
      { name: "rating", label: "Rating" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    searchFields: ["name", "clinic", "text"],
    fields: [
      { name: "name", label: "Patient name", type: "text", required: true, half: true, help: "First name and initial is enough." },
      { name: "clinic", label: "Clinic / treatment", type: "text", half: true },
      { name: "rating", label: "Rating", type: "rating", half: true, defaultValue: 5 },
      { name: "text", label: "Testimonial", type: "textarea", rows: 5, required: true, help: "Only publish real feedback, with the patient’s permission." },
      order,
      publish,
    ],
  },
  {
    key: "faqs",
    table: "faqs",
    label: "FAQs",
    singular: "Question",
    icon: "HelpCircle",
    description: "Frequently asked questions on the home and contact pages (also read by Google and AI assistants).",
    titleField: "question",
    subtitleField: "answer",
    columns: [
      { name: "category", label: "Category" },
      { name: "sort_order", label: "Order" },
    ],
    orderBy: [{ column: "sort_order", ascending: true }],
    searchFields: ["question", "answer", "category"],
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", rows: 5, required: true },
      { name: "category", label: "Category", type: "select", options: ["Appointments", "Visiting", "Clinics", "Laboratory", "Payments"], allowCustom: true, half: true },
      order,
      publish,
    ],
  },
];

export function getCollection(key: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.key === key);
}

/**
 * Built-in Google tag IDs. ICM has no container yet — add them in
 * Admin → Settings (two Tag Manager slots: global team + local team).
 * A value saved in Admin → Settings wins; saving it empty switches it off.
 */
export const GOOGLE_TAG_DEFAULTS = { gtm_container_id: "", gtm_container_id_2: "", ga4_measurement_id: "", google_ads_id: "" };

// ---------------------------------------------------------------
// Site settings (key/value). Google tag IDs are validated so nothing
// but a real ID can ever be injected into the page <head>.
// ---------------------------------------------------------------
export const SETTING_GROUPS: SettingGroup[] = [
  {
    title: "Contact details",
    description: "Shown in the header, footer, contact page, booking confirmation and Google listing.",
    fields: [
      { key: "site_name", label: "Center name", placeholder: "International Medical Center" },
      { key: "site_phone", label: "Phone", placeholder: "+255 725 829 595" },
      { key: "site_whatsapp", label: "WhatsApp number", placeholder: "+255 725 829 595", help: "Used by the WhatsApp button. Leave empty to use the phone number." },
      { key: "site_email", label: "Email", placeholder: "info@…", help: "Leave empty to hide email on the website." },
      { key: "site_address", label: "Address", type: "textarea" },
      { key: "map_url", label: "Google Maps link", type: "url", placeholder: "https://maps.google.com/…" },
      { key: "working_hours_weekday", label: "Hours — Monday to Friday", placeholder: "8:30 AM – 5:30 PM" },
      { key: "working_hours_saturday", label: "Hours — Saturday", placeholder: "8:30 AM – 2:00 PM" },
      { key: "working_hours_sunday", label: "Hours — Sunday", placeholder: "Closed" },
    ],
  },
  {
    title: "Home page",
    description: "The headline area at the top of the home page.",
    fields: [
      { key: "hero_badge", label: "Small badge above the headline", placeholder: "An American Healthcare Institution" },
      { key: "hero_title", label: "Headline", placeholder: "Specialist care for every stage of life" },
      { key: "hero_highlight", label: "Highlighted words in the headline", placeholder: "every stage of life", help: "Must appear exactly in the headline; they get a soft highlight." },
      { key: "hero_text", label: "Text under the headline", type: "textarea" },
      { key: "announcement", label: "Announcement bar (optional)", placeholder: "Now open: Dermatology & Aesthetics Clinic", help: "A thin bar at the very top of every page. Leave empty to hide it." },
    ],
  },
  {
    title: "About page",
    fields: [
      { key: "about_title", label: "Heading", placeholder: "American standards of care, in the heart of Dar es Salaam" },
      { key: "about_text", label: "Text", type: "textarea", help: "Blank line = new paragraph." },
    ],
  },
  {
    title: "Appointment emails",
    description: "Who is notified when a patient books online (requires the RESEND_API_KEY on the server).",
    fields: [
      { key: "booking_notify_email", label: "Send new bookings to", placeholder: "appointments@…", help: "Separate several addresses with commas." },
    ],
  },
  {
    title: "Google tags",
    description:
      "Paste your IDs and save — the tags load on every public page. Leave a field empty to switch that tag off.",
    fields: [
      {
        key: "gtm_container_id",
        label: "Google Tag Manager — Container ID (global team)",
        placeholder: "GTM-XXXXXXX",
        pattern: "^GTM-[A-Z0-9]{4,12}$",
        patternHint: "Starts with GTM- (shown at the top of Tag Manager).",
      },
      {
        key: "gtm_container_id_2",
        label: "Google Tag Manager — Second container ID (local team)",
        placeholder: "GTM-XXXXXXX",
        pattern: "^GTM-[A-Z0-9]{4,12}$",
        patternHint: "Starts with GTM-. Loads alongside the first container; leave empty to switch it off.",
      },
      {
        key: "ga4_measurement_id",
        label: "Google Analytics 4 — Measurement ID",
        placeholder: "G-XXXXXXXXXX",
        pattern: "^G-[A-Z0-9]{4,20}$",
        patternHint: "Starts with G- (find it in GA4 → Admin → Data streams).",
      },
      {
        key: "google_ads_id",
        label: "Google Ads — Conversion ID",
        placeholder: "AW-XXXXXXXXXX",
        pattern: "^AW-[0-9]{6,15}$",
        patternHint: "Starts with AW- (Google Ads → Tools → Google tag).",
      },
      {
        key: "google_site_verification",
        label: "Google Search Console — verification code",
        placeholder: "abc123…",
        pattern: "^[A-Za-z0-9_-]{10,100}$",
        patternHint: "Only the content value of the HTML-tag verification method.",
      },
    ],
  },
  {
    title: "Social links",
    description: "Icons in the website footer. Leave empty to hide one.",
    fields: [
      { key: "instagram_url", label: "Instagram", type: "url", placeholder: "https://instagram.com/…" },
      { key: "facebook_url", label: "Facebook", type: "url", placeholder: "https://facebook.com/…" },
      { key: "linkedin_url", label: "LinkedIn", type: "url", placeholder: "https://linkedin.com/company/…" },
      { key: "youtube_url", label: "YouTube", type: "url", placeholder: "https://youtube.com/@…" },
    ],
  },
];

export const ALL_SETTING_FIELDS = SETTING_GROUPS.flatMap((g) => g.fields);
