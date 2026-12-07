
import type { RequestHandler } from "express";
import * as userService from "../services/user.service.ts";
import { AppError } from "../utils/app-error.ts";

const VALID_ROLES = ["ALL", "ADMIN", "USER"];
const VALID_STATUSES = ["ALL", "ACTIVE", "INACTIVE"];
const VALID_GENDERS = [
  "ALL",
  "MALE",
  "FEMALE",
  "OTHER",
  "PREFER_NOT_TO_SAY",
];

export const getAllUsers: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const {
      page,
      limit,
      search,
      role,
      status,
      gender,
    } = req.query;

    if (role && !VALID_ROLES.includes(String(role))) {
      throw new AppError("Invalid user role filter", 400);
    }

    if (status && !VALID_STATUSES.includes(String(status))) {
      throw new AppError("Invalid user status filter", 400);
    }

    if (gender && !VALID_GENDERS.includes(String(gender))) {
      throw new AppError("Invalid gender filter", 400);
    }

    const result = await userService.getAllUsers({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search ? String(search) : "",
      role: role ? String(role) as "ALL" | "ADMIN" | "USER" : "ALL",
      status: status
        ? String(status) as "ALL" | "ACTIVE" | "INACTIVE"
        : "ALL",
      gender: gender
        ? String(gender) as
            | "ALL"
            | "MALE"
            | "FEMALE"
            | "OTHER"
            | "PREFER_NOT_TO_SAY"
        : "ALL",
    });

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
