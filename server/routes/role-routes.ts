import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { RoleService } from "../services/role-service.js";
import { fail, ok } from "../utils/http.js";
import { createRoleSchema, updateRoleSchema } from "../validators/role.js";

const router = Router();
const service = new RoleService();
const getId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

router.use(authenticate, authorize("roles.read"));

router.get("/", async (_req, res) => ok(res, await service.list()));

router.post("/", authorize("roles.create"), async (req, res) => {
  try {
    const payload = createRoleSchema.parse(req.body);
    return ok(res, await service.create(payload), 201);
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Create role failed");
  }
});

router.put("/:id", authorize("roles.update"), async (req, res) => {
  try {
    const payload = updateRoleSchema.parse(req.body);
    return ok(res, await service.update(getId(req.params.id), payload));
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Update role failed");
  }
});

router.delete("/:id", authorize("roles.delete"), async (req, res) => {
  await service.delete(getId(req.params.id));
  return ok(res, { deleted: true });
});

export { router as roleRoutes };
