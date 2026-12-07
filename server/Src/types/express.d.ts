import type { AuthenticatedUser } from "./auth.types.ts";

export type UserRole = "USER" | "ADMIN";
export type AuthProvider = "PASSWORD" | "GOOGLE";
export type Gender =
  | "MALE"
  | "FEMALE"
  | "OTHER"
  | "PREFER_NOT_TO_SAY";

export interface IUser {
  name: string;
  username: string;
  email: string;
  mobileNumber?: string;
  gender: Gender;
  avatarUrl: string;
  bio?: string;

  passwordHash: string;
  role: UserRole;
  firebaseUid?: string;
  authProviders: AuthProvider[];
  isActive: boolean;
  lastLoginAt?: Date | null;

  refreshTokenHash: string | null;

  createdAt: Date;
  updatedAt: Date;
}




declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export {};
