
import User from "../models/user.model.ts";

export type GetAllUsersQuery = {
  page?: number;
  limit?: number;
  search?: string;
  role?: "ADMIN" | "USER" | "ALL";
  status?: "ACTIVE" | "INACTIVE" | "ALL";
  gender?:
    | "MALE"
    | "FEMALE"
    | "OTHER"
    | "PREFER_NOT_TO_SAY"
    | "ALL";
};

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getAllUsers = async (query: GetAllUsersQuery) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};

  if (query.search?.trim()) {
    const searchRegex = new RegExp(
      escapeRegex(query.search.trim()),
      "i"
    );

    filter.$or = [
      { name: searchRegex },
      { username: searchRegex },
      { email: searchRegex },
      { mobileNumber: searchRegex },
    ];
  }

  if (query.role && query.role !== "ALL") {
    filter.role = query.role;
  }

  if (query.status === "ACTIVE") {
    filter.isActive = true;
  } else if (query.status === "INACTIVE") {
    filter.isActive = false;
  }

  if (query.gender && query.gender !== "ALL") {
    filter.gender = query.gender;
  }

  const [
    users,
    totalUsers,
    activeUsers,
    inactiveUsers,
    adminUsers,
  ] = await Promise.all([
    User.find(filter)
      .select(
        "name username email mobileNumber gender avatarUrl bio role isActive lastLoginAt createdAt updatedAt"
      )
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    User.countDocuments(filter),

    User.countDocuments({ isActive: true }),

    User.countDocuments({ isActive: false }),

    User.countDocuments({ role: "ADMIN" }),
  ]);

  const totalPages = Math.ceil(totalUsers / limit);

  return {
    users,
    stats: {
      totalUsers: await User.countDocuments(),
      activeUsers,
      inactiveUsers,
      adminUsers,
    },
    pagination: {
      currentPage: page,
      pageSize: limit,
      totalUsers,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};
