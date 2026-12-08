import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axios";

import type {
  LoginInput,
  RegisterInput,
  GoogleAuthInput,
  AuthUser,
  AuthApiResponse,
  ApiMessageResponse,
  ThunkConfig,
  UpdateUserInput,
} from "./authTypes";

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

export const loginUser = createAsyncThunk<
  AuthUser,
  LoginInput,
  ThunkConfig
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post<AuthApiResponse>(
      "/auth/login",
      credentials
    );

    return data.data.user!;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const registerUser = createAsyncThunk<
  AuthUser,
  RegisterInput,
  ThunkConfig
>("auth/register", async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post<AuthApiResponse>(
      "/auth/register",
      userData
    );

    return data.data.user!;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const googleAuthUser = createAsyncThunk<
  AuthUser,
  GoogleAuthInput,
  ThunkConfig
>("auth/google", async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post<AuthApiResponse>(
      "/auth/google",
      credentials
    );

    return data.data.user!;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const getCurrentUser = createAsyncThunk<
  AuthUser,
  void,
  ThunkConfig
>("auth/me", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.get<AuthApiResponse>(
      "/auth/me"
    );

    return data.data.user!;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});


export const updateUser = createAsyncThunk<
  AuthUser,
  UpdateUserInput,
  ThunkConfig
>("auth/updateUser", async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.patch<AuthApiResponse>(
      "/auth/me",
      userData
    );

    return data.data.user!;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});


export const refreshToken = createAsyncThunk<
  void,
  void,
  ThunkConfig
>("auth/refresh", async (_, { rejectWithValue }) => {
  try {
    await axiosInstance.post<ApiMessageResponse>("/auth/refresh");
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const logoutUser = createAsyncThunk<
  string,
  void,
  ThunkConfig
>("auth/logout", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axiosInstance.post<ApiMessageResponse>(
      "/auth/logout"
    );

    return data.message;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});