import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { UserService } from "../services/user-service.js";
import { fail, ok } from "../utils/http.js";
import { createUserSchema, updateUserSchema } from "../validators/user.js";

const router = Router();
const service = new UserService();
const getId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

router.use(authenticate, authorize("users.read"));

router.get("/", async (_req, res) => ok(res, await service.list()));

router.post("/", authorize("users.create"), async (req, res) => {
  try {
    const payload = createUserSchema.parse(req.body);
    return ok(res, await service.create(payload), 201);
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Create user failed");
  }
});

router.put("/:id", authorize("users.update"), async (req, res) => {
  try {
    const payload = updateUserSchema.parse(req.body);
    return ok(res, await service.update(getId(req.params.id), payload));
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Update user failed");
  }
});

router.delete("/:id", authorize("users.delete"), async (req, res) => {
  await service.delete(getId(req.params.id));
  return ok(res, { deleted: true });
});

export { router as userRoutes };
