import { randomUUID } from "node:crypto";
import { RoleRepository } from "../repositories/role-repository.js";

export class RoleService {
  private repository = new RoleRepository();

  async list() {
    const roles = await this.repository.list();
    const permissionMap = await this.repository.getPermissionIdsByRoleIds(
      roles.map((role) => role.id as string)
    );

    return roles.map((role) => ({
      ...role,
      permissionIds: permissionMap.get(role.id as string) ?? []
    }));
  }

  async create(input: {
    name: string;
    displayName: string;
    description: string;
    permissionIds: string[];
  }) {
    const role = await this.repository.create({
      id: randomUUID(),
      name: input.name,
      displayName: input.displayName,
      description: input.description
    });

    await this.repository.syncPermissions(role.id, input.permissionIds);
    return role;
  }

  async update(
    id: string,
    input: {
      name: string;
      displayName: string;
      description: string;
      permissionIds: string[];
    }
  ) {
    const role = await this.repository.update(id, input);
    await this.repository.syncPermissions(id, input.permissionIds);
    return role;
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
