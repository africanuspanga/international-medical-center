import Link from "next/link";
import { Phone } from "lucide-react";
import { getSite } from "@/lib/cms/content";

export async function CtaBand({ title = "Ready to see a specialist?", text = "Request an appointment online and our team will confirm your time by phone or WhatsApp.", clinic }: { title?: string; text?: string; clinic?: string }) {
  const site = await getSite();
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-navy-200">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={clinic ? `/book?clinic=${clinic}` : "/book"} className="btn-red min-h-13 px-7">
                Book an appointment
              </Link>
              <a href={site.phoneHref} className="btn-ghost-light min-h-13 px-6 tabular-nums">
                <Phone className="h-4 w-4" aria-hidden="true" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
