import { db } from "../db/knex.js";

export class PermissionRepository {
  list() {
    return db("permissions").select("*").orderBy("name");
  }

  findById(id: string) {
    return db("permissions").where({ id }).first();
  }

  async create(input: {
    id: string;
    name: string;
    displayName: string;
    description: string;
  }) {
    await db("permissions").insert({
      id: input.id,
      name: input.name,
      display_name: input.displayName,
      description: input.description
    });

    return this.findById(input.id);
  }

  async createMany(
    inputs: Array<{
      id: string;
      name: string;
      displayName: string;
      description: string;
    }>
  ) {
    await db("permissions").insert(
      inputs.map((input) => ({
        id: input.id,
        name: input.name,
        display_name: input.displayName,
        description: input.description
      }))
    );

    return db("permissions").whereIn(
      "id",
      inputs.map((input) => input.id)
    );
  }

  async update(
    id: string,
    input: { name: string; displayName: string; description: string }
  ) {
    await db("permissions").where({ id }).update({
      name: input.name,
      display_name: input.displayName,
      description: input.description,
      updated_at: db.fn.now()
    });

    return this.findById(id);
  }

  delete(id: string) {
    return db("permissions").where({ id }).del();
  }
}
