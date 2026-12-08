import type { RequestHandler } from "express";

import * as authService from "../services/auth.service.ts";
import * as oauthService from "../services/oauth.service.ts";

import {
  accessCookieOptions,
  refreshCookieOptions,
  accessClearOptions,
  refreshClearOptions,
} from "../utils/cookie.ts";

import { AppError } from "../utils/app-error.ts";

export const register: RequestHandler = async (req, res) => {
  const result = await authService.registerUser(req.body);

  res.cookie("accessToken", result.accessToken, accessCookieOptions);

  res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: {
      user: result.user,
    },
  });
};

export const login: RequestHandler = async (req, res) => {
  const result = await authService.loginUser(req.body);

  res.cookie("accessToken", result.accessToken, accessCookieOptions);

  res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: result.user,
    },
  });
};

export const refresh: RequestHandler = async (req, res) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    throw new AppError("Refresh token is required", 401);
  }

  try {
    const result = await authService.refreshUserToken(token);

    res.cookie("accessToken", result.accessToken, accessCookieOptions);

    res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

    res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
    });
  } catch (error) {
    if (error instanceof AppError && error.statusCode === 401) {
      res.clearCookie("accessToken", accessClearOptions);
      res.clearCookie("refreshToken", refreshClearOptions);
    }

    throw error;
  }
};

export const logout: RequestHandler = async (req, res) => {
  await authService.logoutUser(req.cookies?.refreshToken);

  res.clearCookie("accessToken", accessClearOptions);
  res.clearCookie("refreshToken", refreshClearOptions);

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const me: RequestHandler = async (req, res) => {
  if (!req.user) throw new AppError("Authentication required", 401);

  const user = await authService.getCurrentUser(req.user);

  res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
};

export const googleAuth: RequestHandler = async (req, res) => {
  const result = await oauthService.googleSignIn(req.body.idToken);

  res.cookie("accessToken", result.accessToken, accessCookieOptions);

  res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

  res.status(200).json({
    success: true,
    message: "Google authentication successful",
    data: {
      user: result.user,
    },
  });
};



export const updateMe: RequestHandler = async (req, res) => {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }

  const user = await authService.updateCurrentUser(
    req.user,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: {
      user,
    },
  });
};
