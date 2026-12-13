"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { inDisplayOrder, loadIndex, search, type SearchEntry } from "@/lib/search";
import { SearchResults, SUGGESTIONS } from "./search-results";

type Index = Awaited<ReturnType<typeof loadIndex>>;

/** Header search button that opens a search dialog (also "/" or Ctrl/⌘ + K). */
export function SiteSearch({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<Index>([]);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const results: SearchEntry[] = useMemo(() => inDisplayOrder(search(index, query, 30)), [index, query]);
  const active = Math.min(cursor, Math.max(results.length - 1, 0));

  const open = useCallback(() => {
    loadIndex().then(setIndex);
    dialog.current?.showModal();
    requestAnimationFrame(() => input.current?.select());
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);

  // Only the desktop instance listens, so the shortcut opens one dialog.
  useEffect(() => {
    if (variant !== "desktop") return;
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, variant]);

  // Keep the highlighted result visible while moving with the arrow keys.
  useEffect(() => {
    document.getElementById(`site-search-${variant}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, variant]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor(Math.min(active + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor(Math.max(active - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = results[active];
      close();
      router.push(r ? r.href : `/search?q=${encodeURIComponent(query)}`);
    }
  };

  const id = `site-search-${variant}`;

  return (
    <>
      {variant === "desktop" ? (
        <button
          type="button"
          onClick={open}
          aria-label="Search the site"
          className="hidden h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-3 text-sm xl:pr-2 text-muted transition-colors hover:border-navy-300 hover:text-navy-900 lg:inline-flex"
        >
          <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="hidden xl:inline">Search</span>
          <kbd className="ml-3 hidden rounded border border-line px-1.5 py-0.5 font-sans text-[0.6875rem] text-navy-400 xl:inline">/</kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-label="Search the site"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-900 lg:hidden"
        >
          <Search className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      )}

      <dialog
        ref={dialog}
        aria-label="Search the site"
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-navy-950/40 sm:mx-auto sm:mt-[10vh] sm:h-auto sm:max-w-2xl"
      >
        <div className="flex h-full flex-col bg-white sm:h-auto sm:max-h-[75vh] sm:rounded-2xl sm:border sm:border-line">
          <div className="flex items-center gap-3 border-b border-line px-4 sm:px-5">
            <Search className="h-5 w-5 shrink-0 text-navy-400" strokeWidth={1.5} aria-hidden="true" />
            <input
              ref={input}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Doctor, treatment, lab test or clinic"
              aria-label="Search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={`${id}-results`}
              aria-activedescendant={results.length ? `${id}-${active}` : undefined}
              autoComplete="off"
              className="h-16 min-w-0 flex-1 bg-transparent text-base text-navy-900 placeholder:text-navy-300 focus:outline-none"
            />
            <button type="button" onClick={close} className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-muted hover:bg-navy-50 hover:text-navy-900">
              <X className="h-4 w-4 sm:hidden" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Esc</span>
            </button>
          </div>

          <div id={`${id}-results`} className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4">
            {query.trim() === "" ? (
              <div className="px-3 py-2">
                <p className="text-xs font-semibold text-navy-400">Try</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setQuery(s);
                        setCursor(0);
                        input.current?.focus();
                      }}
                      className="rounded-lg border border-line px-3 py-1.5 text-sm text-navy-800 transition-colors hover:border-navy-300 hover:bg-navy-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length ? (
              <SearchResults results={results} active={active} onPick={close} idPrefix={id} />
            ) : (
              <div className="px-3 py-8 text-center">
                <p className="font-medium text-navy-900">No results for “{query.trim()}”</p>
                <p className="mt-1 text-sm text-muted">Try another word, or call or WhatsApp us and we’ll point you to the right specialist.</p>
              </div>
            )}
          </div>

          <div className="hidden items-center gap-4 border-t border-line px-5 py-3 text-xs text-navy-400 sm:flex">
            <span><kbd className="font-sans">↑</kbd> <kbd className="font-sans">↓</kbd> to move</span>
            <span><kbd className="font-sans">Enter</kbd> to open</span>
            <span><kbd className="font-sans">Esc</kbd> to close</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
