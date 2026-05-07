import { z } from "zod";

export const createRoleSchema = z.object({
  name: z.string().min(2),
  displayName: z.string().min(2),
  description: z.string().min(2),
  permissionIds: z.array(z.string()).default([])
});

export const updateRoleSchema = createRoleSchema;
