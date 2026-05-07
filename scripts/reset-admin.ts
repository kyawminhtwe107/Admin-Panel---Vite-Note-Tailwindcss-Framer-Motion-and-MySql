import "dotenv/config";
import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import knex from "knex";

const db = knex({
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 8889),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "root",
    database: process.env.DB_NAME ?? "account_beczenithplace"
  }
});

const adminEmail = "admin@beczenithplace.com";
const adminPassword = "password123";

async function main() {
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  let superAdminRole = await db("roles").where({ name: "super_admin" }).first();

  if (!superAdminRole) {
    const roleId = randomUUID();
    await db("roles").insert({
      id: roleId,
      name: "super_admin",
      display_name: "Super Admin",
      description: "Full access to users, roles, and permissions"
    });

    superAdminRole = await db("roles").where({ id: roleId }).first();
  }

  let adminUser = await db("users").where({ email: adminEmail }).first();

  if (!adminUser) {
    const userId = randomUUID();
    await db("users").insert({
      id: userId,
      name: "Admin User",
      email: adminEmail,
      password_hash: passwordHash
    });

    adminUser = await db("users").where({ id: userId }).first();
  } else {
    await db("users")
      .where({ id: adminUser.id })
      .update({
        name: "Admin User",
        password_hash: passwordHash,
        updated_at: db.fn.now()
      });
  }

  const hasRole = await db("role_user")
    .where({
      user_id: adminUser.id,
      role_id: superAdminRole.id
    })
    .first();

  if (!hasRole) {
    await db("role_user").insert({
      user_id: adminUser.id,
      role_id: superAdminRole.id
    });
  }

  console.log(
    `Admin account reset for ${adminEmail} in database ${process.env.DB_NAME ?? "account_beczenithplace"}`
  );
  console.log(`Password: ${adminPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.destroy();
  });
