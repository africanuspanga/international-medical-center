import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "./json-ld";
import { absoluteUrl } from "@/lib/site";

export type Crumb = { name: string; href: string };

export function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  children,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50/80 to-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-48 h-[30rem] w-[30rem] rounded-full bg-sky-tint blur-3xl" />
      <div className={`container-x relative pb-12 pt-8 sm:pb-16 sm:pt-10 ${aside ? "grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              {all.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-navy-300" aria-hidden="true" />}
                  {i === all.length - 1 ? (
                    <span aria-current="page" className="font-medium text-navy-800">{c.name}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-navy-900">{c.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
          <h1 className={`${eyebrow ? "mt-3" : "mt-8"} max-w-3xl text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.4rem]`}>{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
          {children}
        </div>
        {aside}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
        }}
      />
    </section>
  );
}
