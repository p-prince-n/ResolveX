
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axios";

import type {
  GetAllUsersInput,
  GetAllUsersApiResponse,
  ThunkConfig,
} from "./admin.types.ts";

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null) {
    const err = error as {
      response?: {
        data?: {
          message?: string;
        };
      };
      message?: string;
    };

    return (
      err.response?.data?.message ||
      err.message ||
      "Something went wrong"
    );
  }

  return "Something went wrong";
};

export const getAllUsers = createAsyncThunk<
  GetAllUsersApiResponse["data"],
  GetAllUsersInput,
  ThunkConfig
>(
  "admin/getAllUsers",
  async (params, { rejectWithValue }) => {
    try {
      const { data } =
        await axiosInstance.get<GetAllUsersApiResponse>(
          "/admin",
          {
            params: {
              page: params.page,
              limit: params.limit,
              search: params.search,
              role: params.role,
              status: params.status,
              gender: params.gender,
            },
          }
        );

      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);
