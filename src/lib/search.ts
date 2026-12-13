import type { SearchEntry, SearchKind } from "./search-index";

export type { SearchEntry, SearchKind };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

type Prepared = SearchEntry & { _title: string; _all: string };

export function prepare(entries: SearchEntry[]): Prepared[] {
  return entries.map((e) => ({ ...e, _title: norm(e.title), _all: norm(`${e.title} ${e.meta} ${e.terms}`) }));
}

const KIND_WEIGHT: Record<SearchKind, number> = { Clinic: 40, Doctor: 35, Page: 20, Treatment: 10, "Lab test": 8, Question: 5 };

/**
 * Every word must appear somewhere; titles that start with the query rank first.
 * If nothing matches every word ("knee pain"), fall back to entries that match
 * the most words, so the right clinic still shows up.
 */
export function search(index: Prepared[], query: string, limit = 40): SearchEntry[] {
  const q = norm(query);
  if (!q) return [];
  const words = q.split(" ").filter((w) => w.length > 1 || q.length === 1);
  if (!words.length) return [];

  const rank = (e: Prepared, matched: number) => {
    let score = KIND_WEIGHT[e.kind] + matched * 30;
    if (e._title === q) score += 100;
    else if (e._title.startsWith(q)) score += 60;
    else if (e._title.includes(q)) score += 40;
    else if (words.every((w) => e._title.includes(w))) score += 25;
    // Prefer short titles: "ECG" over a long treatment description.
    return score - Math.min(e._title.length, 80) / 10;
  };

  let scored: { e: Prepared; score: number }[] = [];
  for (const e of index) if (words.every((w) => e._all.includes(w))) scored.push({ e, score: rank(e, words.length) });

  if (!scored.length && words.length > 1) {
    // Rarer words count for more: in "knee pain", "knee" beats "pain".
    const useful = words.filter((w) => w.length > 2);
    const df = new Map(useful.map((w) => [w, index.filter((e) => e._all.includes(w)).length]));
    for (const e of index) {
      const hits = useful.filter((w) => e._all.includes(w));
      if (hits.length) scored.push({ e, score: rank(e, 0) + hits.reduce((sum, w) => sum + 120 / (df.get(w) || 1), 0) });
    }
    scored = scored.sort((a, b) => b.score - a.score).slice(0, Math.min(limit, 12));
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ e }) => ({ kind: e.kind, title: e.title, meta: e.meta, href: e.href, terms: "" }));
}

export const KIND_ORDER: SearchKind[] = ["Clinic", "Doctor", "Treatment", "Lab test", "Page", "Question"];

/** Results in display order: grouped by kind, best match first inside each group. */
export function inDisplayOrder(results: SearchEntry[]): SearchEntry[] {
  return KIND_ORDER.flatMap((k) => results.filter((r) => r.kind === k));
}

export const KIND_LABEL: Record<SearchKind, string> = {
  Clinic: "Clinics",
  Doctor: "Doctors",
  Treatment: "Treatments and services",
  "Lab test": "Lab tests",
  Page: "Pages",
  Question: "Questions",
};

let cache: Promise<Prepared[]> | null = null;

/** Loads the prebuilt index once per page view. */
export function loadIndex(): Promise<Prepared[]> {
  cache ??= fetch("/search-index.json")
    .then((r) => (r.ok ? r.json() : []))
    .then((d: SearchEntry[]) => prepare(d))
    .catch(() => {
      cache = null;
      return [];
    });
  return cache;
}
