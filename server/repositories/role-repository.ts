import { db } from "../db/knex.js";

export class RoleRepository {
  list() {
    return db("roles").select("*").orderBy("name");
  }

  async getPermissionIdsByRoleIds(roleIds: string[]) {
    if (!roleIds.length) {
      return new Map<string, string[]>();
    }

    const rows = await db("permission_role")
      .select("role_id", "permission_id")
      .whereIn("role_id", roleIds);
    const permissionMap = new Map<string, string[]>();

    for (const row of rows) {
      const roleId = row.role_id as string;
      const permissionId = row.permission_id as string;
      const currentPermissionIds = permissionMap.get(roleId) ?? [];
      currentPermissionIds.push(permissionId);
      permissionMap.set(roleId, currentPermissionIds);
    }

    return permissionMap;
  }

  findById(id: string) {
    return db("roles").where({ id }).first();
  }

  async create(input: {
    id: string;
    name: string;
    displayName: string;
    description: string;
  }) {
    await db("roles").insert({
      id: input.id,
      name: input.name,
      display_name: input.displayName,
      description: input.description
    });

    return this.findById(input.id);
  }

  async update(
    id: string,
    input: { name: string; displayName: string; description: string }
  ) {
    await db("roles").where({ id }).update({
      name: input.name,
      display_name: input.displayName,
      description: input.description,
      updated_at: db.fn.now()
    });

    return this.findById(id);
  }

  delete(id: string) {
    return db("roles").where({ id }).del();
  }

  async syncPermissions(roleId: string, permissionIds: string[]) {
    await db("permission_role").where({ role_id: roleId }).del();

    if (!permissionIds.length) return;

    await db("permission_role").insert(
      permissionIds.map((permissionId) => ({
        role_id: roleId,
        permission_id: permissionId
      }))
    );
  }
}
