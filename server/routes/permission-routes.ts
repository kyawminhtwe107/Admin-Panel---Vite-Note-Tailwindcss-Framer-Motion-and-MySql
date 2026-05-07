import { Router } from "express";
import { authenticate } from "../middlewares/authenticate.js";
import { authorize } from "../middlewares/authorize.js";
import { PermissionService } from "../services/permission-service.js";
import { fail, ok } from "../utils/http.js";
import { createPermissionSchema, updatePermissionSchema } from "../validators/permission.js";

const router = Router();
const service = new PermissionService();
const getId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

router.use(authenticate, authorize("permissions.read"));

router.get("/", async (_req, res) => ok(res, await service.list()));

router.post("/", authorize("permissions.create"), async (req, res) => {
  try {
    const payload = createPermissionSchema.parse(req.body);
    return ok(res, await service.create(payload), 201);
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Create permission failed");
  }
});

router.put("/:id", authorize("permissions.update"), async (req, res) => {
  try {
    const payload = updatePermissionSchema.parse(req.body);
    return ok(res, await service.update(getId(req.params.id), payload));
  } catch (error) {
    return fail(res, error instanceof Error ? error.message : "Update permission failed");
  }
});

router.delete("/:id", authorize("permissions.delete"), async (req, res) => {
  await service.delete(getId(req.params.id));
  return ok(res, { deleted: true });
});

export { router as permissionRoutes };
