import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import type { HeroCard, Site } from "@/lib/cms/content";

function Headline({ title, highlight }: { title: string; highlight: string }) {
  const i = highlight ? title.indexOf(highlight) : -1;
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className="highlight">{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  );
}

function Card({ card, priority, className = "" }: { card: HeroCard; priority?: boolean; className?: string }) {
  const body = (
    <>
      <Image
        src={card.src}
        alt={card.caption ? `${card.title} — ${card.caption}` : card.title}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 22vw, 60vw"
        className="object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur-md">
        <span className="block text-sm font-semibold text-navy-900">{card.title}</span>
        {card.caption && <span className="mt-0.5 block text-xs text-muted">{card.caption}</span>}
      </span>
    </>
  );
  const cls = `group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy-100 ${className}`;
  return card.href ? (
    <Link href={card.href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Hero({ site, cards, testCount, clinicCount }: { site: Site; cards: HeroCard[]; testCount: number; clinicCount: number }) {
  // Two columns for desktop; repeat the list so the loop is seamless.
  const colA = cards.filter((_, i) => i % 2 === 0);
  const colB = cards.filter((_, i) => i % 2 === 1);
  const a = colA.length ? colA : cards;
  const b = colB.length ? colB : cards;
  const stats = [
    { value: String(clinicCount), label: "Specialist clinics" },
    { value: `${Math.floor(testCount / 10) * 10}+`, label: "Laboratory tests" },
    { value: "4", label: "Consultation languages" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-navy-50/70">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-sky-tint blur-3xl" />
      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          {site.hero.badge && (
            <p className="inline-flex items-center gap-2 rounded-xl bg-sky-tint px-3.5 py-2 text-[0.8125rem] font-semibold text-navy-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {site.hero.badge}
            </p>
          )}
          <p className="mt-6 text-base font-medium text-muted">International Medical Center · Dar es Salaam</p>
          <h1 className="mt-3 text-[2.6rem] font-semibold leading-[1.06] sm:text-6xl lg:text-[4.1rem]">
            <Headline title={site.hero.title} highlight={site.hero.highlight} />
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{site.hero.text}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/book" className="btn-primary min-h-13 px-7">
              Book an appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn-soft min-h-13 px-6">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">Prefer to talk? Call or WhatsApp us — we’ll find you a time.</p>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-navy-900">{s.value}</dd>
                <dd className="mt-1 text-[0.8125rem] leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Desktop: two vertical columns scrolling in opposite directions */}
        <div className="relative hidden h-[40rem] overflow-hidden rounded-[2.25rem] mask-fade-y lg:block" aria-label="Inside International Medical Center">
          <div className="grid h-full grid-cols-2 gap-4">
            <div className="animate-marquee-y pause-on-hover [--marquee-duration:46s]">
              {[...a, ...a].map((card, i) => (
                <div key={`a${i}`} className="pb-4" inert={i >= a.length}>
                  <Card card={card} priority={i === 0} />
                </div>
              ))}
            </div>
            <div className="animate-marquee-y pause-on-hover [--marquee-duration:52s] [animation-direction:reverse]">
              {[...b, ...b].map((card, i) => (
                <div key={`b${i}`} className="pb-4" inert={i >= b.length}>
                  <Card card={card} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & tablet: one horizontal row */}
        <div className="-mx-5 overflow-hidden mask-fade-x sm:-mx-8 lg:hidden" aria-label="Inside International Medical Center">
          <div className="animate-marquee-x pause-on-hover flex w-max pl-5 [--marquee-duration:38s]">
            {[...cards, ...cards].map((card, i) => (
              <div key={`m${i}`} className="shrink-0 pr-3" inert={i >= cards.length}>
                <Card card={card} priority={i === 0} className="w-56 sm:w-64" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
