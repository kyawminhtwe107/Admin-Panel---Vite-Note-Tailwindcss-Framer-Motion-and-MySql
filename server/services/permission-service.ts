import { randomUUID } from "node:crypto";
import { PermissionRepository } from "../repositories/permission-repository.js";

const permissionActions = [
  { suffix: "read", label: "Read" },
  { suffix: "create", label: "Create" },
  { suffix: "update", label: "Update" },
  { suffix: "delete", label: "Delete" }
] as const;

function normalizePermissionResource(name: string) {
  const normalized = name.trim().toLowerCase().replace(/\s+/g, "_");

  for (const action of permissionActions) {
    const suffix = `.${action.suffix}`;

    if (normalized.endsWith(suffix)) {
      return normalized.slice(0, -suffix.length);
    }
  }

  return normalized;
}

export class PermissionService {
  private repository = new PermissionRepository();

  list() {
    return this.repository.list();
  }

  create(input: { name: string; displayName: string; description: string }) {
    const resource = normalizePermissionResource(input.name);
    const displayName = input.displayName.trim();
    const description = input.description.trim();

    return this.repository.createMany(
      permissionActions.map((action) => ({
        id: randomUUID(),
        name: `${resource}.${action.suffix}`,
        displayName: `${action.label} ${displayName}`,
        description: `${action.label} ${description}`
      }))
    );
  }

  update(id: string, input: { name: string; displayName: string; description: string }) {
    return this.repository.update(id, input);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
