import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/LanguageProvider";
import type { PermissionRecord } from "@/store/slices/permissionsSlice";

export type RoleFormValues = {
  name: string;
  displayName: string;
  description: string;
  permissionIds: string[];
};

export function RoleFormModal({
  open,
  mode,
  permissions,
  initialValues,
  onClose,
  onSubmit
}: {
  open: boolean;
  mode: "create" | "edit";
  permissions: PermissionRecord[];
  initialValues: RoleFormValues;
  onClose: () => void;
  onSubmit: (values: RoleFormValues) => Promise<void>;
}) {
  const { t } = useLanguage();
  const [values, setValues] = useState<RoleFormValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const permissionGroups = useMemo(() => {
    const groups = new Map<
      string,
      { groupKey: string; label: string; permissions: PermissionRecord[] }
    >();

    for (const permission of permissions) {
      const groupKey = permission.name.split(".")[0] || "general";
      const label = groupKey.charAt(0).toUpperCase() + groupKey.slice(1);
      const existing = groups.get(groupKey);

      if (existing) {
        existing.permissions.push(permission);
      } else {
        groups.set(groupKey, {
          groupKey,
          label,
          permissions: [permission]
        });
      }
    }

    return Array.from(groups.values()).sort((left, right) =>
      left.label.localeCompare(right.label)
    );
  }, [permissions]);
  const allPermissionIds = permissions.map((permission) => permission.id);
  const allSelected =
    permissions.length > 0 && allPermissionIds.every((id) => values.permissionIds.includes(id));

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

  const togglePermission = (permissionId: string, checked: boolean) => {
    setValues((current) => ({
      ...current,
      permissionIds: checked
        ? [...current.permissionIds, permissionId]
        : current.permissionIds.filter((currentPermissionId) => currentPermissionId !== permissionId)
    }));
  };

  const togglePermissionGroup = (permissionIds: string[], checked: boolean) => {
    setValues((current) => ({
      ...current,
      permissionIds: checked
        ? Array.from(new Set([...current.permissionIds, ...permissionIds]))
        : current.permissionIds.filter((permissionId) => !permissionIds.includes(permissionId))
    }));
  };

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
            className="flex max-h-[calc(100vh-3rem)] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-panel shadow-[0_24px_80px_rgba(15,23,42,0.22)]"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-ink/10 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide">
                  {mode === "create" ? t("roles.create") : t("roles.editModal")}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-ink">
                  {mode === "create" ? t("roles.createTitle") : t("roles.editTitle")}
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
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-ink">
                  {t("roles.name")}
                  <input
                    value={values.name}
                    onChange={(event) =>
                      setValues((current) => ({ ...current, name: event.target.value }))
                    }
                    className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none transition placeholder:text-ink/35 focus:border-tide"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium text-ink">
                  {t("roles.displayName")}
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
              </div>

              <label className="grid gap-2 text-sm font-medium text-ink">
                {t("roles.description")}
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

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-ink">{t("roles.permissions")}</p>
                  <p className="mt-1 text-sm text-ink/60">{t("roles.permissionsHelp")}</p>
                </div>
                <div className="flex flex-wrap gap-3 rounded-2xl border border-ink/10 bg-sand px-4 py-3">
                  <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-ink">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      onChange={(event) =>
                        togglePermissionGroup(allPermissionIds, event.target.checked)
                      }
                      className="h-4 w-4 rounded border-ink/20 text-tide focus:ring-tide"
                    />
                    <span>{t("roles.permissionsSelectAll")}</span>
                  </label>
                  {values.permissionIds.length ? (
                    <button
                      type="button"
                      onClick={() => setValues((current) => ({ ...current, permissionIds: [] }))}
                      className="text-sm font-medium text-tide transition hover:text-ink"
                    >
                      {t("roles.permissionsClearAll")}
                    </button>
                  ) : null}
                </div>
                <div className="space-y-4">
                  {permissionGroups.map((group) => {
                    const groupPermissionIds = group.permissions.map((permission) => permission.id);
                    const groupSelected =
                      group.permissions.length > 0 &&
                      groupPermissionIds.every((id) => values.permissionIds.includes(id));

                    return (
                      <div
                        key={group.groupKey}
                        className="rounded-[1.5rem] border border-ink/10 bg-sand/65 p-4"
                      >
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tide">
                              {t("roles.permissionsGroup")}
                            </p>
                            <h3 className="mt-1 font-serif text-2xl text-ink">{group.label}</h3>
                          </div>
                          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-ink">
                            <input
                              type="checkbox"
                              checked={groupSelected}
                              onChange={(event) =>
                                togglePermissionGroup(
                                  groupPermissionIds,
                                  event.target.checked
                                )
                              }
                              className="h-4 w-4 rounded border-ink/20 text-tide focus:ring-tide"
                            />
                            <span>{t("roles.permissionsSelectAll")}</span>
                          </label>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {group.permissions.map((permission) => {
                            const selected = values.permissionIds.includes(permission.id);

                            return (
                              <label
                                key={permission.id}
                                className={`flex cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition ${
                                  selected
                                    ? "border-tide/40 bg-tide/10"
                                    : "border-ink/10 bg-panel hover:border-tide/25"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={selected}
                                  onChange={(event) =>
                                    togglePermission(permission.id, event.target.checked)
                                  }
                                  className="mt-1 h-4 w-4 rounded border-ink/20 text-tide focus:ring-tide"
                                />
                                <div>
                                  <p className="text-sm font-semibold text-ink">
                                    {permission.display_name}
                                  </p>
                                  <p className="mt-1 text-xs text-ink/60">
                                    {permission.description}
                                  </p>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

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
                    ? t("roles.saving")
                    : mode === "create"
                      ? t("roles.createSubmit")
                      : t("roles.updateSubmit")}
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
