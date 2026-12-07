
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";

import { env } from "../config/env.ts";
import type { JwtPayload } from "../types/auth.types.ts";

export const signAccessToken = (userId: string): string => {
  return jwt.sign(
    {
      sub: userId,
      type: "access",
    },
    env.JWT_ACCESS_SECRET,
    {
      algorithm: "HS256",
      expiresIn: env.ACCESS_TOKEN_EXPIRES_IN,
      jwtid: randomUUID(),
    }
  );
};

export const signRefreshToken = (userId: string): string => {
  return jwt.sign(
    {
      sub: userId,
      type: "refresh",
    },
    env.JWT_REFRESH_SECRET,
    {
      algorithm: "HS256",
      expiresIn: env.REFRESH_TOKEN_EXPIRES_IN,
      jwtid: randomUUID(),
    }
  );
};

export const verifyAccessToken = (token: string): JwtPayload => {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
    algorithms: ["HS256"],
  }) as JwtPayload;

  if (
    payload.type !== "access" ||
    typeof payload.sub !== "string" ||
    typeof payload.jti !== "string"
  ) {
    throw new Error("Invalid access token");
  }

  return payload;
};

export const verifyRefreshToken = (token: string): JwtPayload => {
  const payload = jwt.verify(token, env.JWT_REFRESH_SECRET, {
    algorithms: ["HS256"],
  }) as JwtPayload;

  if (
    payload.type !== "refresh" ||
    typeof payload.sub !== "string" ||
    typeof payload.jti !== "string"
  ) {
    throw new Error("Invalid refresh token");
  }

  return payload;
};
