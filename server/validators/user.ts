import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  roleIds: z.array(z.string()).default([])
});

export const updateUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  roleIds: z.array(z.string()).default([])
});
