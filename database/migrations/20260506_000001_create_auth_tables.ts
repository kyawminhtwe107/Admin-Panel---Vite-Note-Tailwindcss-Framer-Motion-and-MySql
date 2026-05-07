import { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("users", (table) => {
    table.uuid("id").primary();
    table.string("name").notNullable();
    table.string("email").notNullable().unique();
    table.string("password_hash").notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("roles", (table) => {
    table.uuid("id").primary();
    table.string("name").notNullable().unique();
    table.string("display_name").notNullable();
    table.text("description").notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("permissions", (table) => {
    table.uuid("id").primary();
    table.string("name").notNullable().unique();
    table.string("display_name").notNullable();
    table.text("description").notNullable();
    table.timestamps(true, true);
  });

  await knex.schema.createTable("role_user", (table) => {
    table.uuid("user_id").references("id").inTable("users").onDelete("CASCADE");
    table.uuid("role_id").references("id").inTable("roles").onDelete("CASCADE");
    table.primary(["user_id", "role_id"]);
  });

  await knex.schema.createTable("permission_role", (table) => {
    table.uuid("permission_id").references("id").inTable("permissions").onDelete("CASCADE");
    table.uuid("role_id").references("id").inTable("roles").onDelete("CASCADE");
    table.primary(["permission_id", "role_id"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema
    .dropTableIfExists("permission_role")
    .dropTableIfExists("role_user")
    .dropTableIfExists("permissions")
    .dropTableIfExists("roles")
    .dropTableIfExists("users");
}
