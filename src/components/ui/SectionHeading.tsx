interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div>
      <h2 className="font-serif text-3xl font-medium tracking-tight text-stone-900">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">
          {description}
        </p>
      )}
    </div>
  );
}
