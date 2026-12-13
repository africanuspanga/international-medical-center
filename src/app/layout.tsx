import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { getSite } from "@/lib/cms/content";
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} | Specialist Clinics in Dar es Salaam`,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
      "International Medical Center",
      "ICM Dar es Salaam",
      "hospital Dar es Salaam",
      "specialist clinic Tanzania",
      "gynecologist Dar es Salaam",
      "dermatologist Dar es Salaam",
      "dentist Dar es Salaam",
      "orthopedic surgeon Dar es Salaam",
      "cardiologist Dar es Salaam",
      "gastroenterologist Dar es Salaam",
      "medical laboratory Dar es Salaam",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { telephone: true, address: true, email: true },
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "en_TZ",
      siteName: SITE_NAME,
      title: `${SITE_NAME} | ${SITE_TAGLINE}`,
      description: DEFAULT_DESCRIPTION,
      url: "/",
    },
    twitter: { card: "summary_large_image", title: `${SITE_NAME} | ${SITE_TAGLINE}`, description: DEFAULT_DESCRIPTION },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    manifest: "/manifest.webmanifest",
    category: "health",
    verification: site.verification ? { google: site.verification } : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#1b2550",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-TZ" className={jakarta.variable}>
      <body className="min-h-dvh" suppressHydrationWarning>{children}</body>
    </html>
  );
}
