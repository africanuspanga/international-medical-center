"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { inDisplayOrder, loadIndex, search } from "@/lib/search";
import { SearchResults, SUGGESTIONS } from "./search-results";

type Index = Awaited<ReturnType<typeof loadIndex>>;

export function SearchPage() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [index, setIndex] = useState<Index | null>(null);

  useEffect(() => {
    loadIndex().then(setIndex);
  }, []);

  // Keep the address bar in step so a search can be shared or bookmarked.
  useEffect(() => {
    const t = setTimeout(() => {
      const q = query.trim();
      router.replace(q ? `${pathname}?q=${encodeURIComponent(q)}` : pathname, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [query, pathname, router]);

  const results = useMemo(() => (index ? inDisplayOrder(search(index, query, 80)) : []), [index, query]);

  return (
    <div>
      <label htmlFor="page-q" className="sr-only">Search the site</label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
        <input
          id="page-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Doctor, treatment, lab test or clinic"
          autoFocus
          autoComplete="off"
          className="input min-h-14 pl-13 text-base"
        />
      </div>

      <div className="mt-8" aria-live="polite">
        {query.trim() === "" ? (
          <div>
            <p className="text-sm text-muted">Try one of these</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => setQuery(s)} className="rounded-lg border border-line px-3 py-1.5 text-sm text-navy-800 transition-colors hover:border-navy-300 hover:bg-navy-50">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : !index ? (
          <p className="text-sm text-muted">Searching…</p>
        ) : results.length ? (
          <>
            <p className="mb-6 text-sm text-muted">
              {results.length === 80 ? "80+" : results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}”
            </p>
            <div className="-mx-3">
              <SearchResults results={results} idPrefix="page-search" />
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-line p-6">
            <p className="font-medium text-navy-900">No results for “{query.trim()}”</p>
            <p className="mt-1 text-sm text-muted">Try another word, or call or WhatsApp us and we’ll point you to the right specialist.</p>
          </div>
        )}
      </div>
    </div>
  );
}
