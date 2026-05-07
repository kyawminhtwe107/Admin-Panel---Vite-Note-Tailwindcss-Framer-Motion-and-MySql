import { AppShell } from "@/components/AppShell";
import { DataCard } from "@/components/DataCard";
import { useLanguage } from "@/components/LanguageProvider";

export function DashboardPage() {
  const { t } = useLanguage();

  return (
    <AppShell>
      <div className="space-y-6">
        <p className="max-w-3xl text-base leading-7 text-ink/70">
          {t("page.dashboard.description")}
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <DataCard>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/50">{t("card.authStack")}</p>
            <p className="mt-3 font-serif text-3xl text-ink">JWT + Express</p>
          </DataCard>
          <DataCard>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/50">{t("card.authorization")}</p>
            <p className="mt-3 font-serif text-3xl text-ink">Roles & Permissions</p>
          </DataCard>
          <DataCard>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/50">{t("card.database")}</p>
            <p className="mt-3 font-serif text-3xl text-ink">MySQL + Knex</p>
          </DataCard>
        </div>
      </div>
    </AppShell>
  );
}
