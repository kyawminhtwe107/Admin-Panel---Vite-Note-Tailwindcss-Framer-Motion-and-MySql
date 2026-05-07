import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export type AuthPayload = {
  userId: string;
  roleIds: string[];
  permissionNames: string[];
};

export function signAuthToken(payload: AuthPayload) {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: "12h" });
}

export function verifyAuthToken(token: string) {
  return jwt.verify(token, env.jwtSecret) as AuthPayload;
}
