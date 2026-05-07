import { db } from "../db/knex.js";

export class AuthRepository {
  findUserByEmail(email: string) {
    return db("users").where({ email }).first();
  }

  async getRolesForUser(userId: string) {
    return db("roles")
      .select("roles.id", "roles.name", "roles.display_name")
      .join("role_user", "roles.id", "role_user.role_id")
      .where("role_user.user_id", userId)
      .orderBy("roles.display_name");
  }

  async getPermissionNamesForUser(userId: string) {
    const rows = await db("permissions")
      .select("permissions.name")
      .join("permission_role", "permissions.id", "permission_role.permission_id")
      .join("role_user", "permission_role.role_id", "role_user.role_id")
      .where("role_user.user_id", userId);

    return rows.map((row) => row.name as string);
  }

  async getRoleIdsForUser(userId: string) {
    const rows = await db("role_user").select("role_id").where("user_id", userId);
    return rows.map((row) => row.role_id as string);
  }
}
