import { randomUUID } from "node:crypto";
import { Knex } from "knex";
import bcrypt from "bcryptjs";

const permissionNames = [
  ["users.read", "Read Users"],
  ["users.create", "Create Users"],
  ["users.update", "Update Users"],
  ["users.delete", "Delete Users"],
  ["roles.read", "Read Roles"],
  ["roles.create", "Create Roles"],
  ["roles.update", "Update Roles"],
  ["roles.delete", "Delete Roles"],
  ["permissions.read", "Read Permissions"],
  ["permissions.create", "Create Permissions"],
  ["permissions.update", "Update Permissions"],
  ["permissions.delete", "Delete Permissions"]
];

export async function seed(knex: Knex): Promise<void> {
  await knex("permission_role").del();
  await knex("role_user").del();
  await knex("permissions").del();
  await knex("roles").del();
  await knex("users").del();

  const permissions = permissionNames.map(([name, displayName]) => ({
    id: randomUUID(),
    name,
    display_name: displayName,
    description: `${displayName} in admin panel`
  }));

  await knex("permissions").insert(permissions);

  const roles = [
    {
      id: randomUUID(),
      name: "super_admin",
      display_name: "Super Admin",
      description: "Full access to users, roles, and permissions"
    },
    {
      id: randomUUID(),
      name: "manager",
      display_name: "Manager",
      description: "Can manage users and view authorization data"
    }
  ];

  await knex("roles").insert(roles);

  await knex("permission_role").insert(
    permissions.map((permission) => ({
      permission_id: permission.id,
      role_id: roles[0].id
    }))
  );

  const managerPermissions = permissions.filter((permission) =>
    ["users.read", "users.create", "users.update", "roles.read", "permissions.read"].includes(
      permission.name
    )
  );

  await knex("permission_role").insert(
    managerPermissions.map((permission) => ({
      permission_id: permission.id,
      role_id: roles[1].id
    }))
  );

  const adminUserId = randomUUID();

  await knex("users").insert({
    id: adminUserId,
    name: "Admin User",
    email: "admin@beczenithplace.com",
    password_hash: await bcrypt.hash("password123", 10)
  });

  await knex("role_user").insert({
    user_id: adminUserId,
    role_id: roles[0].id
  });
}
