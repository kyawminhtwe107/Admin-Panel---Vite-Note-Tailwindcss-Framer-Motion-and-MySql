import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DataTable } from "@/components/DataTable";
import { useLanguage } from "@/components/LanguageProvider";
import {
  PermissionFormModal,
  type PermissionFormValues
} from "@/components/PermissionFormModal";
import { api } from "@/lib/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchPermissions } from "@/store/slices/permissionsSlice";

export function PermissionsPage() {
  const dispatch = useAppDispatch();
  const { t, tList } = useLanguage();
  const permissions = useAppSelector((state) => state.permissions.items);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPermissionId, setEditingPermissionId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [nameFilter, setNameFilter] = useState("");

  useEffect(() => {
    void dispatch(fetchPermissions());
  }, [dispatch]);

  const refresh = async () => {
    await dispatch(fetchPermissions());
  };

  const initialValues = useMemo<PermissionFormValues>(() => {
    const currentPermission = permissions.find(
      (permission) => permission.id === editingPermissionId
    );

    return {
      name: currentPermission?.name ?? "",
      displayName: currentPermission?.display_name ?? "",
      description: currentPermission?.description ?? ""
    };
  }, [editingPermissionId, permissions]);

  const permissionNameOptions = useMemo(
    () => Array.from(new Set(permissions.map((permission) => permission.name))).sort(),
    [permissions]
  );

  const filteredPermissions = useMemo(() => {
    const normalizedFilter = nameFilter.trim().toLowerCase();

    if (!normalizedFilter) {
      return permissions;
    }

    return permissions.filter((permission) =>
      permission.name.toLowerCase().includes(normalizedFilter)
    );
  }, [nameFilter, permissions]);

  const openCreateModal = () => {
    setFormError(null);
    setEditingPermissionId(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (permissionId: string) => {
    setFormError(null);
    setEditingPermissionId(permissionId);
    setModalMode("edit");
    setModalOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl text-base leading-7 text-ink/70">
            {t("page.permissions.description")}
          </p>
          <motion.button
            type="button"
            onClick={openCreateModal}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide"
          >
            <Plus className="h-4 w-4" />
            {t("permissions.create")}
          </motion.button>
        </div>

        {formError ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </p>
        ) : null}

        <div className="rounded-[1.5rem] border border-ink/10 bg-panel p-4 shadow-panel">
          <div className="flex flex-col gap-3 md:flex-row md:items-end">
            <label className="grid flex-1 gap-2 text-sm font-medium text-ink">
              {t("permissions.filterName")}
              <input
                list="permission-name-options"
                value={nameFilter}
                onChange={(event) => setNameFilter(event.target.value)}
                placeholder={t("permissions.filterPlaceholder")}
                className="h-11 rounded-2xl border border-ink/10 bg-transparent px-4 outline-none transition placeholder:text-ink/35 focus:border-tide"
              />
            </label>
            <button
              type="button"
              onClick={() => setNameFilter("")}
              className="rounded-full border border-ink/10 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-sand"
            >
              {t("permissions.filterClear")}
            </button>
          </div>
          <datalist id="permission-name-options">
            {permissionNameOptions.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>

        <DataTable
          headers={tList("permissions.headers")}
          rows={filteredPermissions.map((permission) => [
            permission.name,
            permission.display_name,
            permission.description,
            <div key={permission.id} className="flex gap-2">
              <button
                type="button"
                className="rounded-full border border-ink/10 p-2 text-ink transition hover:bg-sand"
                onClick={() => openEditModal(permission.id)}
                aria-label={t("permissions.edit")}
                title={t("permissions.edit")}
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-full bg-red-50 p-2 text-red-700 transition hover:bg-red-100"
                onClick={async () => {
                  await api.delete(`/permissions/${permission.id}`);
                  await refresh();
                }}
                aria-label={t("permissions.delete")}
                title={t("permissions.delete")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ])}
        />

        <PermissionFormModal
          open={modalOpen}
          mode={modalMode}
          initialValues={initialValues}
          onClose={() => {
            setModalOpen(false);
            setEditingPermissionId(null);
          }}
          onSubmit={async (values) => {
            try {
              setFormError(null);

              if (modalMode === "create") {
                await api.post("/permissions", values);
              } else if (editingPermissionId) {
                await api.put(`/permissions/${editingPermissionId}`, values);
              }

              await refresh();
            } catch (error) {
              setFormError(
                error instanceof Error ? error.message : t("permissions.saveError")
              );
              throw error;
            }
          }}
        />
      </div>
    </AppShell>
  );
}
