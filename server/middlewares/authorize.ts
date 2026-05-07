import type { NextFunction, Request, Response } from "express";
import { fail } from "../utils/http.js";

export function authorize(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth) {
      return fail(res, "Unauthorized", 401);
    }

    if (!req.auth.permissionNames.includes(permission)) {
      return fail(res, "Forbidden", 403);
    }

    next();
  };
}
