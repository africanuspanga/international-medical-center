export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  action,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-6 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem]">
          {title}
        </h2>
        {text && <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
