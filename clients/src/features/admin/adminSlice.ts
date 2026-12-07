
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type {
  AdminState,
  RoleFilter,
  StatusFilter,
  GenderFilter,
} from "./admin.types.ts";

import { getAllUsers } from "./adminThunk";

const initialState: AdminState = {
  users: [],

  stats: {
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    adminUsers: 0,
  },

  pagination: {
    currentPage: 1,
    pageSize: 5,
    totalUsers: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },

  filters: {
    page: 1,
    limit: 5,
    search: "",
    role: "ALL",
    status: "ALL",
    gender: "ALL",
  },

  isLoading: false,
  isError: false,
  isSuccess: false,
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.filters.page = 1;
    },

    setRoleFilter: (
      state,
      action: PayloadAction<RoleFilter>
    ) => {
      state.filters.role = action.payload;
      state.filters.page = 1;
    },

    setStatusFilter: (
      state,
      action: PayloadAction<StatusFilter>
    ) => {
      state.filters.status = action.payload;
      state.filters.page = 1;
    },

    setGenderFilter: (
      state,
      action: PayloadAction<GenderFilter>
    ) => {
      state.filters.gender = action.payload;
      state.filters.page = 1;
    },

    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },

    setPageSize: (state, action: PayloadAction<number>) => {
      state.filters.limit = action.payload;
      state.filters.page = 1;
    },

    resetFilters: (state) => {
      state.filters = {
        ...state.filters,
        page: 1,
        search: "",
        role: "ALL",
        status: "ALL",
        gender: "ALL",
      };
    },

    clearAdminError: (state) => {
      state.error = null;
      state.isError = false;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.isSuccess = false;
        state.error = null;
      })

      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.isSuccess = true;

        state.users = action.payload.users;
        state.stats = action.payload.stats;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isSuccess = false;

        state.error =
          action.payload || "Failed to fetch users";
      });
  },
});

export const {
  setSearch,
  setRoleFilter,
  setStatusFilter,
  setGenderFilter,
  setPage,
  setPageSize,
  resetFilters,
  clearAdminError,
} = adminSlice.actions;

export default adminSlice.reducer;
