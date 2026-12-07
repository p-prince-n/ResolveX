
import type { CookieOptions } from "express";
import { env } from "../config/env.ts";

const commonCookieOptions: CookieOptions = {
  httpOnly: true,
  secure:
    env.NODE_ENV === "production" ||
    env.COOKIE_SAME_SITE === "none",
  sameSite: env.COOKIE_SAME_SITE,
};

export const accessCookieOptions: CookieOptions = {
  ...commonCookieOptions,
  path: "/",
  maxAge: env.ACCESS_TOKEN_EXPIRES_IN * 1000,
};

export const refreshCookieOptions: CookieOptions = {
  ...commonCookieOptions,
  path: "/api/auth",
  maxAge: env.REFRESH_TOKEN_EXPIRES_IN * 1000,
};

export const accessClearOptions: CookieOptions = {
  ...commonCookieOptions,
  path: "/",
};

export const refreshClearOptions: CookieOptions = {
  ...commonCookieOptions,
  path: "/api/auth",
};
