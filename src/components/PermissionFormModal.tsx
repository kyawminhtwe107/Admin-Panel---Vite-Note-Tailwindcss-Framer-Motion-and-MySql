import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/LanguageProvider";

export type PermissionFormValues = {
  name: string;
  displayName: string;
  description: string;
};

export function PermissionFormModal({
  open,
  mode,
  initialValues,
  onClose,
  onSubmit
}: {
  open: boolean;
  mode: "create" | "edit";
  initialValues: PermissionFormValues;
  onClose: () => void;
  onSubmit: (values: PermissionFormValues) => Promise<void>;
}) {
  const { t } = useLanguage();
  const [values, setValues] = useState<PermissionFormValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) {
      setValues(initialValues);
      setSubmitting(false);
    }
  }, [initialValues, open]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/45 px-4 py-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="flex max-h-[calc(100vh-3rem)] w-full max-w-xl flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-panel shadow-[0_24px_80px_rgba(15,23,42,0.22)]"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-ink/10 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide">
                  {mode === "create" ? t("permissions.create") : t("permissions.editModal")}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-ink">
                  {mode === "create"
                    ? t("permissions.createTitle")
                    : t("permissions.editTitle")}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-ink/10 p-2 text-ink/65 transition hover:border-tide/30 hover:text-tide"
                aria-label={t("modal.close")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              className="flex-1 space-y-6 overflow-y-auto px-6 py-6"
              onSubmit={async (event) => {
                event.preventDefault();
                setSubmitting(true);

                try {
                  await onSubmit(values);
                  onClose();
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {mode === "create" ? (
                <div className="rounded-2xl border border-tide/20 bg-tide/10 px-4 py-3 text-sm text-ink/75">
                  {t("permissions.createHelp")}
                </div>
              ) : null}

              <label className="grid gap-2 text-sm font-medium text-ink">
                {t("permissions.name")}
                <input
                  value={values.name}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, name: event.target.value }))
                  }
                  className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none transition placeholder:text-ink/35 focus:border-tide"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-ink">
                {t("permissions.displayName")}
                <input
                  value={values.displayName}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      displayName: event.target.value
                    }))
                  }
                  className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none transition placeholder:text-ink/35 focus:border-tide"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-ink">
                {t("permissions.description")}
                <textarea
                  value={values.description}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      description: event.target.value
                    }))
                  }
                  rows={4}
                  className="rounded-2xl border border-ink/10 bg-transparent px-4 py-3 outline-none transition placeholder:text-ink/35 focus:border-tide"
                />
              </label>

              <div className="flex justify-end gap-3 border-t border-ink/10 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-ink/10 px-5 py-3 text-sm font-semibold text-ink transition hover:bg-sand"
                >
                  {t("modal.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting
                    ? t("permissions.saving")
                    : mode === "create"
                      ? t("permissions.createSubmit")
                      : t("permissions.updateSubmit")}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
