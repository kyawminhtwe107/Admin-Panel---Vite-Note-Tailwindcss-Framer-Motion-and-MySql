export function PageHeader({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-2">
      <h1 className="font-serif text-5xl text-ink">{title}</h1>
      <p className="max-w-3xl text-base leading-7 text-ink/70">{description}</p>
    </div>
  );
}
