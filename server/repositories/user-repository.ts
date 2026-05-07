import { db } from "../db/knex.js";

export class UserRepository {
  list() {
    return db("users").select("id", "name", "email", "created_at").orderBy("created_at", "desc");
  }

  async getRoleIdsByUserIds(userIds: string[]) {
    if (!userIds.length) {
      return new Map<string, string[]>();
    }

    const rows = await db("role_user").select("user_id", "role_id").whereIn("user_id", userIds);
    const roleMap = new Map<string, string[]>();

    for (const row of rows) {
      const userId = row.user_id as string;
      const roleId = row.role_id as string;
      const currentRoleIds = roleMap.get(userId) ?? [];
      currentRoleIds.push(roleId);
      roleMap.set(userId, currentRoleIds);
    }

    return roleMap;
  }

  findById(id: string) {
    return db("users").where({ id }).first();
  }

  async create(input: { id: string; name: string; email: string; passwordHash: string }) {
    await db("users").insert({
      id: input.id,
      name: input.name,
      email: input.email,
      password_hash: input.passwordHash
    });

    return this.findById(input.id);
  }

  async update(id: string, input: { name: string; email: string }) {
    await db("users").where({ id }).update({
      name: input.name,
      email: input.email,
      updated_at: db.fn.now()
    });

    return this.findById(id);
  }

  delete(id: string) {
    return db("users").where({ id }).del();
  }

  async syncRoles(userId: string, roleIds: string[]) {
    await db("role_user").where({ user_id: userId }).del();

    if (!roleIds.length) return;

    await db("role_user").insert(
      roleIds.map((roleId) => ({
        user_id: userId,
        role_id: roleId
      }))
    );
  }
}
