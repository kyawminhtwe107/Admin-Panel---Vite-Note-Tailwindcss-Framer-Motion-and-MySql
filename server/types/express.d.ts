import "express";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        roleIds: string[];
        permissionNames: string[];
      };
    }
  }
}

export {};
