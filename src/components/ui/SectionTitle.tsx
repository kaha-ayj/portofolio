type SectionTitleProps = {
  eyebrow: string;
  title: string;
  index: string;
  tone?: "dark" | "light";
};

export default function SectionTitle({
  eyebrow,
  title,
  index,
  tone = "dark",
}: SectionTitleProps) {
  const dark = tone === "dark";

  return (
    <div
      className={`border-b-2 pb-6 sm:pb-8 ${
        dark ? "border-warm-white/20 text-warm-white" : "border-deep-navy/15 text-deep-navy"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2.5 bg-stone-blue px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.2em] text-deep-navy">
          {eyebrow}
        </p>
        <span
          aria-hidden="true"
          className="hidden bg-stone-blue px-2.5 pb-0.5 pt-1 font-display text-3xl font-bold leading-none tracking-[-0.04em] text-deep-navy sm:block sm:text-4xl"
        >
          {index}
        </span>
      </div>
      <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5.2vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.035em]">
        {title}
      </h2>
    </div>
  );
}
