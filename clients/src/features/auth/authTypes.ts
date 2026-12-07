export type Gender =
  | "MALE"
  | "FEMALE"
  | "OTHER"
  | "PREFER_NOT_TO_SAY";

export type UserRole = "USER" | "ADMIN";

export interface AuthUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  mobileNumber?: string;
  gender: Gender;
  avatarUrl: string;
  bio: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LoginInput {
  identifier: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  username: string;
  email: string;
  password: string;
  mobileNumber?: string;
  gender?: Gender;
}

export interface GoogleAuthInput {
  idToken: string;
}

export interface AuthApiResponse {
  success: boolean;
  message?: string;
  data: {
    user?: AuthUser;
  };
}

export interface ApiMessageResponse {
  success: boolean;
  message: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  message: string | null;
}

export interface ThunkConfig {
  rejectValue: string;
}