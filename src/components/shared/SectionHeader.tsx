interface SectionHeaderProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({
  label,
  title,
  highlight,
  description,
  centered = true,
}: SectionHeaderProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <div className={`mb-14 ${centered ? "text-center" : ""}`}>
      {label && (
        <span className="section-label">{label}</span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 leading-tight text-slate-900 font-heading"
      >
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="text-brand">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p
          className={`text-lg leading-relaxed max-w-2xl text-slate-600 ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
