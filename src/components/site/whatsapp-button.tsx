import { getSite } from "@/lib/cms/content";
import { SocialIcon } from "./social-icon";

export async function WhatsAppButton() {
  const site = await getSite();
  const text = encodeURIComponent("Hello International Medical Center, I would like to book an appointment.");
  return (
    <a
      href={`${site.whatsappHref}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <SocialIcon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
