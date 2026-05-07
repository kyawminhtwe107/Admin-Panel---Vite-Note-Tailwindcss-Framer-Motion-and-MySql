import type { NextFunction, Request, Response } from "express";
import { verifyAuthToken } from "../utils/jwt.js";
import { fail } from "../utils/http.js";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return fail(res, "Unauthorized", 401);
  }

  try {
    const token = header.slice(7);
    req.auth = verifyAuthToken(token);
    next();
  } catch {
    return fail(res, "Invalid token", 401);
  }
}
