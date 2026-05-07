import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DataTable } from "@/components/DataTable";
import { useLanguage } from "@/components/LanguageProvider";
import { RoleFormModal, type RoleFormValues } from "@/components/RoleFormModal";
import { api } from "@/lib/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchPermissions } from "@/store/slices/permissionsSlice";
import { fetchRoles } from "@/store/slices/rolesSlice";

export function RolesPage() {
  const dispatch = useAppDispatch();
  const { t, tList } = useLanguage();
  const roles = useAppSelector((state) => state.roles.items);
  const permissions = useAppSelector((state) => state.permissions.items);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    void dispatch(fetchRoles());
    void dispatch(fetchPermissions());
  }, [dispatch]);

  const refresh = async () => {
    await Promise.all([dispatch(fetchRoles()), dispatch(fetchPermissions())]);
  };

  const initialValues = useMemo<RoleFormValues>(() => {
    const currentRole = roles.find((role) => role.id === editingRoleId);

    return {
      name: currentRole?.name ?? "",
      displayName: currentRole?.display_name ?? "",
      description: currentRole?.description ?? "",
      permissionIds: currentRole?.permissionIds ?? []
    };
  }, [editingRoleId, roles]);

  const openCreateModal = () => {
    setFormError(null);
    setEditingRoleId(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (roleId: string) => {
    setFormError(null);
    setEditingRoleId(roleId);
    setModalMode("edit");
    setModalOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl text-base leading-7 text-ink/70">
            {t("page.roles.description")}
          </p>
          <motion.button
            type="button"
            onClick={openCreateModal}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide"
          >
            <Plus className="h-4 w-4" />
            {t("roles.create")}
          </motion.button>
        </div>

        {formError ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </p>
        ) : null}

        <DataTable
          headers={tList("roles.headers")}
          rows={roles.map((role) => [
            role.name,
            role.display_name,
            role.description,
            <div key={role.id} className="flex gap-2">
              <button
                type="button"
                className="rounded-full border border-ink/10 p-2 text-ink transition hover:bg-sand"
                onClick={() => openEditModal(role.id)}
                aria-label={t("roles.edit")}
                title={t("roles.edit")}
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-full bg-red-50 p-2 text-red-700 transition hover:bg-red-100"
                onClick={async () => {
                  await api.delete(`/roles/${role.id}`);
                  await refresh();
                }}
                aria-label={t("roles.delete")}
                title={t("roles.delete")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ])}
        />

        <RoleFormModal
          open={modalOpen}
          mode={modalMode}
          permissions={permissions}
          initialValues={initialValues}
          onClose={() => {
            setModalOpen(false);
            setEditingRoleId(null);
          }}
          onSubmit={async (values) => {
            try {
              setFormError(null);

              if (modalMode === "create") {
                await api.post("/roles", values);
              } else if (editingRoleId) {
                await api.put(`/roles/${editingRoleId}`, values);
              }

              await refresh();
            } catch (error) {
              setFormError(error instanceof Error ? error.message : t("roles.saveError"));
              throw error;
            }
          }}
        />
      </div>
    </AppShell>
  );
}
