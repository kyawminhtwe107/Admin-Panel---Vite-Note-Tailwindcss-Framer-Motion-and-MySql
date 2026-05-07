import { randomUUID } from "node:crypto";
import { UserRepository } from "../repositories/user-repository.js";
import { hashPassword } from "../utils/password.js";

export class UserService {
  private repository = new UserRepository();

  async list() {
    const users = await this.repository.list();
    const roleMap = await this.repository.getRoleIdsByUserIds(
      users.map((user) => user.id as string)
    );

    return users.map((user) => ({
      ...user,
      roleIds: roleMap.get(user.id as string) ?? []
    }));
  }

  async create(input: {
    name: string;
    email: string;
    password: string;
    roleIds: string[];
  }) {
    const passwordHash = await hashPassword(input.password);
    const user = await this.repository.create({
      id: randomUUID(),
      name: input.name,
      email: input.email,
      passwordHash
    });

    await this.repository.syncRoles(user.id, input.roleIds);
    return user;
  }

  async update(
    id: string,
    input: { name: string; email: string; roleIds: string[] }
  ) {
    const user = await this.repository.update(id, input);
    await this.repository.syncRoles(id, input.roleIds);
    return user;
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
