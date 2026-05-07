export function DataCard({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[1.5rem] border border-ink/10 bg-panel p-6 shadow-panel ${className}`}>
      {children}
    </div>
  );
}
