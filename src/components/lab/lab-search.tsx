"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ServiceGroup } from "@/lib/seed";

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function LabSearch({ groups }: { groups: ServiceGroup[] }) {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("All");
  const q = norm(useDeferredValue(query));

  // Site search links here as /lab-tests?q=…; read it after hydration so the
  // full list stays in the prerendered HTML.
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL on mount
    if (initial) setQuery(initial);
  }, []);

  const sections = useMemo(() => ["All", ...Array.from(new Set(groups.map((g) => g.section?.trim()).filter(Boolean) as string[]))], [groups]);

  const results = useMemo(() => {
    return groups
      .filter((g) => section === "All" || g.section?.trim() === section)
      .map((g) => {
        if (!q) return g;
        // A match on the panel name keeps the whole panel.
        if (norm(`${g.title} ${g.description ?? ""}`).includes(q)) return g;
        return { ...g, items: g.items.filter((i) => norm(i).includes(q)) };
      })
      .filter((g) => g.items.length > 0);
  }, [groups, q, section]);

  const count = results.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="sticky top-[4.5rem] z-20 -mx-5 bg-white/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-20">
        <label htmlFor="lab-q" className="sr-only">Search tests</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" aria-hidden="true" />
          <input
            id="lab-q"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a test, e.g. HbA1c, thyroid, vitamin D…"
            className="input h-14 rounded-2xl pl-13 pr-12 text-base"
            autoComplete="off"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-navy-500 hover:bg-navy-50" aria-label="Clear search">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
          {sections.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={section === s}
              onClick={() => setSection(s)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${section === s ? "border-navy-900 bg-navy-900 text-white" : "border-line bg-white text-navy-700 hover:border-navy-300"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {count} {count === 1 ? "test" : "tests"} {q ? `matching “${query.trim()}”` : section === "All" ? "available" : `in ${section}`}
      </p>

      {results.length ? (
        <div className="mt-6 columns-1 gap-4 md:columns-2 xl:columns-3">
          {results.map((g) => (
            <div key={`${g.section}-${g.title}`} className="card mb-4 break-inside-avoid p-6">
              {g.section && section === "All" && <p className="text-xs font-semibold text-brand-red">{g.section}</p>}
              <h3 className="mt-1 font-semibold text-navy-900">{g.title}</h3>
              {g.description && <p className="mt-1 text-sm text-muted">{g.description}</p>}
              <ul className="mt-4 space-y-2">
                {g.items.map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-800">
                    <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-navy-300" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[var(--radius-card)] border border-dashed border-line p-10 text-center">
          <p className="font-semibold text-navy-900">No tests match your search.</p>
          <p className="mt-1 text-sm text-muted">We may still offer it. Call or WhatsApp us and our lab team will check.</p>
        </div>
      )}
    </div>
  );
}
