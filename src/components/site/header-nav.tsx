"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarCheck, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { ClinicIcon } from "./clinic-icon";

type NavClinic = { slug: string; name: string; icon: string; tagline: string };

const LINKS = [
  { href: "/doctors", label: "Doctors" },
  { href: "/lab-tests", label: "Lab Tests" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function HeaderNav({
  clinics,
  phone,
  phoneHref,
  whatsappHref,
}: {
  clinics: NavClinic[];
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mobileClinics, setMobileClinics] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus whenever the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMega(false);
    setDrawer(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mega && !drawer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setDrawer(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (mega && megaRef.current && !megaRef.current.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mega, drawer]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [drawer]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || mega ? "border-line bg-white/90 shadow-[0_8px_30px_-18px_rgb(18_26_54/0.25)] backdrop-blur-xl" : "border-transparent bg-white"
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center gap-6 lg:h-20">
        <Link href="/" className="shrink-0" aria-label="International Medical Center — home">
          <Image src="/brand/icm-logo.svg" alt="International Medical Center — An American Healthcare Institution" width={2732} height={1000} priority className="h-11 w-auto lg:h-[3.25rem]" />
        </Link>

        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 lg:flex">
          <div ref={megaRef} className="relative" onMouseEnter={openMega} onMouseLeave={scheduleClose}>
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="clinics-menu"
              onClick={() => setMega((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[0.9375rem] font-medium transition hover:bg-navy-50 ${
                active("/clinics") ? "text-navy-900" : "text-muted hover:text-navy-900"
              }`}
            >
              Clinics
              <ChevronDown className={`h-4 w-4 transition-transform ${mega ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div
              id="clinics-menu"
              className={`absolute left-0 top-full w-[44rem] pt-3 transition duration-200 ${mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
            >
              <div className="card grid grid-cols-2 gap-1 p-3">
                {clinics.map((c) => (
                  <Link key={c.slug} href={`/clinics/${c.slug}`} className="group flex gap-3 rounded-2xl p-3 transition hover:bg-navy-50">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-tint text-navy-700 transition group-hover:bg-white">
                      <ClinicIcon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-navy-900">{c.name}</span>
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">{c.tagline}</span>
                    </span>
                  </Link>
                ))}
                <Link href="/clinics" className="col-span-2 mt-1 flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-100">
                  View all clinics & services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition hover:bg-navy-50 ${
                active(l.href) ? "text-navy-900" : "text-muted hover:text-navy-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a href={phoneHref} className="btn-soft hidden min-h-11 px-5 text-sm xl:inline-flex">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {phone}
          </a>
          <Link href="/book" className="btn-red hidden min-h-11 px-5 text-sm sm:inline-flex">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book appointment
          </Link>
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-label="Open menu"
            aria-expanded={drawer}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-900 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <div className={`absolute inset-0 bg-navy-950/40 backdrop-blur-sm transition-opacity ${drawer ? "opacity-100" : "opacity-0"}`} onClick={() => setDrawer(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${drawer ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
            <Image src="/brand/icm-logo.svg" alt="" width={2732} height={1000} className="h-10 w-auto" />
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
            <button
              type="button"
              onClick={() => setMobileClinics((v) => !v)}
              aria-expanded={mobileClinics}
              className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-lg font-semibold text-navy-900"
            >
              Clinics
              <ChevronDown className={`h-5 w-5 transition-transform ${mobileClinics ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ${mobileClinics ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="space-y-1 pb-2 pl-2">
                  {clinics.map((c) => (
                    <Link key={c.slug} href={`/clinics/${c.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium text-navy-800 hover:bg-navy-50">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-tint text-navy-700">
                        <ClinicIcon name={c.icon} className="h-4.5 w-4.5" />
                      </span>
                      {c.name}
                    </Link>
                  ))}
                  <Link href="/clinics" className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-red">
                    All clinics →
                  </Link>
                </div>
              </div>
            </div>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-2xl px-4 py-3.5 text-lg font-semibold text-navy-900 hover:bg-navy-50">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-2 border-t border-line p-5">
            <Link href="/book" className="btn-red w-full">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book appointment
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a href={phoneHref} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call
              </a>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
