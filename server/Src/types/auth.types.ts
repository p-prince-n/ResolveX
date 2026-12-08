
import type {
  Gender,
  UserRole,
} from "./express.d.ts";

export interface RegisterInput {
  name: string;
  username: string;
  email: string;
  password: string;
  mobileNumber?: string;
  gender?: Gender;
}

export interface LoginInput {
  identifier: string;
  password: string;
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export interface PublicUser {
  id: string;
  name: string;
  username: string;
  email: string;
  mobileNumber?: string;
  gender: Gender;
  avatarUrl: string;
  bio: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface AuthServiceResult extends TokenPair {
  user: PublicUser;
}

export interface JwtPayload {
  sub: string;
  type: "access" | "refresh";
  jti: string;
}

export interface UpdateProfileInput {
  name?: string;
  username?: string;
  mobileNumber?: string;
  gender?: "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";
  avatarUrl?: string;
  bio?: string;
}
