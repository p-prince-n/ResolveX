import type { RequestHandler } from "express";
import User from "../models/user.model.ts";
import { verifyAccessToken } from "../utils/jwt.ts";
import { AppError } from "../utils/app-error.ts";
import { UserRole } from '../types/express.ts';
export const protect: RequestHandler = async (req,_res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      throw new AppError("Please login first", 401);
    }

    let decoded;

    try {
      decoded = verifyAccessToken(token);
    } catch {
      throw new AppError("Invalid or expired access token", 401);
    }

    const user = await User.findById(decoded.sub);

    if (!user || !user.isActive) {
      throw new AppError("Account not found or inactive", 401);
    }

    req.user = {
      id: String(user._id),
      name: user.name,
      username: user.username,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (
  ...roles: UserRole[]
): RequestHandler => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You are not authorized", 403)
      );
    }

    next();
  };
};
