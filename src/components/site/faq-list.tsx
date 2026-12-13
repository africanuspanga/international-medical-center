import { Plus } from "lucide-react";
import type { Faq } from "@/lib/cms/content";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
      {faqs.map((f, i) => (
        <details key={f.question} className="group px-6 py-1 sm:px-7" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition group-open:rotate-45">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="-mt-1 pb-6 pr-12 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
