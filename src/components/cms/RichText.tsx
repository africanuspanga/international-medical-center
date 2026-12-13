/* eslint-disable @next/next/no-img-element -- CMS images can come from any uploaded URL */
import Link from "next/link";
import { parseInline, parseMarkdown, type Block } from "@/lib/cms/markdown";

type Classes = Partial<Record<"h2" | "h3" | "p" | "ul" | "ol" | "li" | "quote" | "img" | "a", string>>;

const DEFAULTS: Required<Classes> = {
  h2: "text-2xl font-semibold text-navy-900 mt-10 mb-3",
  h3: "text-lg font-semibold text-navy-900 mt-7 mb-2",
  p: "text-navy-800/85 text-[1.0625rem] leading-relaxed",
  ul: "space-y-2.5 pl-1",
  ol: "list-decimal space-y-2 pl-6 text-navy-800/85 leading-relaxed",
  li: "flex items-start gap-3 text-navy-800/85 leading-relaxed before:mt-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-brand-red before:content-['']",
  quote: "bg-sky-tint border-l-4 border-navy-700 rounded-r-2xl p-5 mt-8 text-navy-800 leading-relaxed font-medium",
  img: "my-6 w-full rounded-3xl",
  a: "text-navy-800 font-semibold underline underline-offset-4 hover:text-brand-red",
};

export function Inline({ text, linkClass }: { text: string; linkClass?: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => {
        if (part.kind === "bold") return <strong key={i}>{part.text}</strong>;
        if (part.kind === "italic") return <em key={i}>{part.text}</em>;
        if (part.kind === "link") {
          return part.href.startsWith("/") ? (
            <Link key={i} href={part.href} className={linkClass}>
              {part.text}
            </Link>
          ) : (
            <a key={i} href={part.href} className={linkClass} target="_blank" rel="noopener">
              {part.text}
            </a>
          );
        }
        return <span key={i}>{part.text}</span>;
      })}
    </>
  );
}

export function RichText({
  source,
  blocks,
  classes,
  quotePrefix,
}: {
  source?: string | null;
  blocks?: Block[];
  classes?: Classes;
  /** Text shown before each callout, e.g. "💡 ". */
  quotePrefix?: string;
}) {
  const c = { ...DEFAULTS, ...classes };
  const items = blocks ?? parseMarkdown(source);

  return (
    <>
      {items.map((block, i) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? (
              <h2 key={i} className={c.h2}>
                <Inline text={block.text} linkClass={c.a} />
              </h2>
            ) : (
              <h3 key={i} className={c.h3}>
                <Inline text={block.text} linkClass={c.a} />
              </h3>
            );
          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag key={i} className={block.ordered ? c.ol : c.ul}>
                {block.items.map((item, j) => (
                  <li key={j} className={block.ordered ? undefined : c.li}>
                    <Inline text={item} linkClass={c.a} />
                  </li>
                ))}
              </ListTag>
            );
          }
          case "quote":
            return (
              <blockquote key={i} className={c.quote}>
                {quotePrefix}
                <Inline text={block.text} linkClass={c.a} />
              </blockquote>
            );
          case "image":
            return <img key={i} src={block.src} alt={block.alt} loading="lazy" className={c.img} />;
          default:
            return (
              <p key={i} className={c.p}>
                <Inline text={block.text} linkClass={c.a} />
              </p>
            );
        }
      })}
    </>
  );
}
