
import type { ProfileUser } from "../../types.ts";

export type RoleFilter = "ALL" | "ADMIN" | "USER";

export type StatusFilter = "ALL" | "ACTIVE" | "INACTIVE";

export type GenderFilter =
  | "ALL"
  | "MALE"
  | "FEMALE"
  | "OTHER"
  | "PREFER_NOT_TO_SAY";

export interface GetAllUsersInput {
  page: number;
  limit: number;
  search: string;
  role: RoleFilter;
  status: StatusFilter;
  gender: GenderFilter;
}

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  adminUsers: number;
}

export interface AdminPagination {
  currentPage: number;
  pageSize: number;
  totalUsers: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetAllUsersApiResponse {
  success: boolean;
  message: string;
  data: {
    users: ProfileUser[];
    stats: AdminStats;
    pagination: AdminPagination;
  };
}

export interface AdminState {
  users: ProfileUser[];
  stats: AdminStats;
  pagination: AdminPagination;
  filters: GetAllUsersInput;

  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  error: string | null;
}

export interface ThunkConfig {
  rejectValue: string;
}
