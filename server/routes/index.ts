import { Router } from "express";
import { authRoutes } from "./auth-routes.js";
import { permissionRoutes } from "./permission-routes.js";
import { roleRoutes } from "./role-routes.js";
import { userRoutes } from "./user-routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/roles", roleRoutes);
router.use("/permissions", permissionRoutes);

export { router };
