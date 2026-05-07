import { z } from "zod";

export const createPermissionSchema = z.object({
  name: z.string().min(2),
  displayName: z.string().min(2),
  description: z.string().min(2)
});

export const updatePermissionSchema = createPermissionSchema;
