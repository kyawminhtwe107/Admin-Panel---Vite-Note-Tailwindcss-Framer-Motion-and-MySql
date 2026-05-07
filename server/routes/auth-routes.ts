import { Router } from "express";
import { ZodError } from "zod";
import { AuthService } from "../services/auth-service.js";
import { fail, ok } from "../utils/http.js";
import { loginSchema, registerSchema } from "../validators/auth.js";

const router = Router();
const service = new AuthService();

router.post("/login", async (req, res) => {
  try {
    const payload = loginSchema.parse(req.body);
    return ok(res, await service.login(payload.email, payload.password));
  } catch (error) {
    if (error instanceof ZodError) {
      return fail(res, "Invalid login payload", 400);
    }

    if (error instanceof Error && error.message === "Invalid credentials") {
      return fail(res, error.message, 401);
    }

    return fail(res, error instanceof Error ? error.message : "Login failed", 500);
  }
});

router.post("/register", async (req, res) => {
  try {
    const payload = registerSchema.parse(req.body);
    return ok(res, await service.register(payload), 201);
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Register failed", 400);
  }
});

export { router as authRoutes };
