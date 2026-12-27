export function PageBanner({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="hero text-[#f6f3ec]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e0c36a]">{eyebrow}</p>
        <h1 className="font-display mt-2 text-5xl font-extrabold uppercase leading-none sm:text-7xl">{title}</h1>
        {description ? <p className="mt-4 max-w-2xl leading-7 text-white/75">{description}</p> : null}
      </div>
    </div>
  );
}
