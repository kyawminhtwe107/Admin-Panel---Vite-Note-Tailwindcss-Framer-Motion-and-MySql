import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DataTable } from "@/components/DataTable";
import { useLanguage } from "@/components/LanguageProvider";
import { UserFormModal, type UserFormValues } from "@/components/UserFormModal";
import { api } from "@/lib/api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchRoles } from "@/store/slices/rolesSlice";
import { fetchUsers } from "@/store/slices/usersSlice";

export function UsersPage() {
  const dispatch = useAppDispatch();
  const { t, tList } = useLanguage();
  const users = useAppSelector((state) => state.users.items);
  const roles = useAppSelector((state) => state.roles.items);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    void dispatch(fetchUsers());
    void dispatch(fetchRoles());
  }, [dispatch]);

  const refresh = async () => {
    await Promise.all([dispatch(fetchUsers()), dispatch(fetchRoles())]);
  };

  const initialValues = useMemo<UserFormValues>(() => {
    const currentUser = users.find((user) => user.id === editingUserId);

    return {
      name: currentUser?.name ?? "",
      email: currentUser?.email ?? "",
      password: "",
      roleIds: currentUser?.roleIds ?? []
    };
  }, [editingUserId, users]);

  const openCreateModal = () => {
    setFormError(null);
    setEditingUserId(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (userId: string) => {
    setFormError(null);
    setEditingUserId(userId);
    setModalMode("edit");
    setModalOpen(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl text-base leading-7 text-ink/70">
            {t("page.users.description")}
          </p>
          <motion.button
            type="button"
            onClick={openCreateModal}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-tide"
          >
            <Plus className="h-4 w-4" />
            {t("users.create")}
          </motion.button>
        </div>

        {formError ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {formError}
          </p>
        ) : null}

        <DataTable
          headers={tList("users.headers")}
          rows={users.map((user) => [
            user.name,
            user.email,
            user.created_at,
            <div key={user.id} className="flex gap-2">
              <button
                type="button"
                className="rounded-full border border-ink/10 p-2 text-ink transition hover:bg-sand"
                onClick={() => openEditModal(user.id)}
                aria-label={t("users.edit")}
                title={t("users.edit")}
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-full bg-red-50 p-2 text-red-700 transition hover:bg-red-100"
                onClick={async () => {
                  await api.delete(`/users/${user.id}`);
                  await refresh();
                }}
                aria-label={t("users.delete")}
                title={t("users.delete")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ])}
        />

        <UserFormModal
          open={modalOpen}
          mode={modalMode}
          roles={roles}
          initialValues={initialValues}
          onClose={() => {
            setModalOpen(false);
            setEditingUserId(null);
          }}
          onSubmit={async (values) => {
            try {
              setFormError(null);

              if (modalMode === "create") {
                await api.post("/users", {
                  name: values.name,
                  email: values.email,
                  password: values.password,
                  roleIds: values.roleIds
                });
              } else if (editingUserId) {
                await api.put(`/users/${editingUserId}`, {
                  name: values.name,
                  email: values.email,
                  roleIds: values.roleIds
                });
              }

              await refresh();
            } catch (error) {
              setFormError(error instanceof Error ? error.message : t("users.saveError"));
              throw error;
            }
          }}
        />
      </div>
    </AppShell>
  );
}
