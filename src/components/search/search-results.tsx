"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KIND_LABEL, KIND_ORDER, type SearchEntry } from "@/lib/search";

/** Results grouped by kind. `active` is the keyboard-highlighted index in flat order. */
export function SearchResults({
  results,
  active,
  onPick,
  idPrefix,
}: {
  results: SearchEntry[];
  active?: number;
  onPick?: () => void;
  idPrefix: string;
}) {
  // `results` is already in display order; work out where each group starts.
  const groups = KIND_ORDER.map((kind) => ({ kind, items: results.filter((r) => r.kind === kind) }))
    .filter((g) => g.items.length)
    .map((g, n, all) => ({ ...g, start: all.slice(0, n).reduce((sum, x) => sum + x.items.length, 0) }));
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <section key={g.kind} aria-label={KIND_LABEL[g.kind]}>
          <h3 className="px-3 text-xs font-semibold text-navy-400">{KIND_LABEL[g.kind]}</h3>
          <ul className="mt-2" role="listbox" aria-label={KIND_LABEL[g.kind]}>
            {g.items.map((r, j) => {
              const i = g.start + j;
              const on = i === active;
              return (
                <li key={`${r.kind}-${r.href}-${r.title}`} role="option" aria-selected={on} id={`${idPrefix}-${i}`}>
                  <Link
                    href={r.href}
                    onClick={onPick}
                    className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${on ? "bg-navy-50" : "hover:bg-navy-50"}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.9375rem] font-medium text-navy-900">{r.title}</span>
                      {r.meta && <span className="block truncate text-[0.8125rem] text-muted">{r.meta}</span>}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 text-navy-400 transition-opacity ${on ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export const SUGGESTIONS = ["Dentist", "Pregnancy", "Heart", "Knee pain", "Blood test", "Botox", "Endoscopy"];
