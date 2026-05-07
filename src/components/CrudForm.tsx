import { useLanguage } from "@/components/LanguageProvider";

type Field = {
  name: string;
  label: string;
  placeholder?: string;
};

export function CrudForm({
  title,
  fields,
  onSubmit
}: {
  title: string;
  fields: Field[];
  onSubmit: (formData: Record<string, string>) => void;
}) {
  const { t } = useLanguage();

  return (
    <form
      className="rounded-[1.5rem] border border-ink/10 bg-panel p-6 shadow-panel"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        onSubmit(Object.fromEntries(formData.entries()) as Record<string, string>);
        event.currentTarget.reset();
      }}
    >
      <h2 className="font-serif text-2xl text-ink">{title}</h2>
      <div className="mt-5 grid gap-4">
        {fields.map((field) => (
          <label key={field.name} className="grid gap-2 text-sm font-medium text-ink">
            {field.label}
            <input
              name={field.name}
              placeholder={field.placeholder}
              className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none transition placeholder:text-ink/35 focus:border-tide"
            />
          </label>
        ))}
      </div>
      <button
        type="submit"
        className="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide"
      >
        {t("form.save")}
      </button>
    </form>
  );
}
