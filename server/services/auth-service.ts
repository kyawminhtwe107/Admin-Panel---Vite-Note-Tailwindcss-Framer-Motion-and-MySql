import { randomUUID } from "node:crypto";
import { AuthRepository } from "../repositories/auth-repository.js";
import { UserRepository } from "../repositories/user-repository.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { signAuthToken } from "../utils/jwt.js";

export class AuthService {
  private authRepository = new AuthRepository();
  private userRepository = new UserRepository();

  async login(email: string, password: string) {
    const user = await this.authRepository.findUserByEmail(email);

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const valid = await comparePassword(password, user.password_hash);

    if (!valid) {
      throw new Error("Invalid credentials");
    }

    const roles = await this.authRepository.getRolesForUser(user.id);
    const roleIds = roles.map((role) => role.id as string);
    const permissionNames = await this.authRepository.getPermissionNamesForUser(user.id);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      },
      roles: roles.map((role) => ({
        id: role.id as string,
        name: role.name as string,
        displayName: role.display_name as string
      })),
      token: signAuthToken({
        userId: user.id,
        roleIds,
        permissionNames
      })
    };
  }

  async register(input: {
    name: string;
    email: string;
    password: string;
  }) {
    const passwordHash = await hashPassword(input.password);
    return this.userRepository.create({
      id: randomUUID(),
      name: input.name,
      email: input.email,
      passwordHash
    });
  }
}
