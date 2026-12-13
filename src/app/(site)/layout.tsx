import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { OrganizationJsonLd } from "@/components/site/json-ld";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { GoogleTagManagerNoScript, GoogleTags } from "@/components/site/google-tags";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GoogleTagManagerNoScript />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
      <OrganizationJsonLd />
      <GoogleTags />
    </>
  );
}
