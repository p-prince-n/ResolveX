
import bcrypt from "bcrypt";

import User from "../models/user.model.ts";
import { AppError } from "../utils/app-error.ts";
import { hashToken } from "../utils/token.ts";
import { type IUser } from '../types/express.ts';

import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.ts";

import type {
  RegisterInput,
  LoginInput,
  UpdateProfileInput,
  PublicUser,
  AuthenticatedUser,
  AuthServiceResult,
} from "../types/auth.types.ts";

const SALT_ROUNDS = 12;

const getPublicUser = (user: IUser & { _id: unknown }): PublicUser => ({
  id: String(user._id),
  name: user.name,
  username: user.username,
  email: user.email,
  mobileNumber: user.mobileNumber,
  gender: user.gender,
  avatarUrl: user.avatarUrl,
  bio: user.bio ?? "",
  role: user.role,
  isActive: user.isActive,
  lastLoginAt: user.lastLoginAt ?? null,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const createAuthResult = async (
  user: InstanceType<typeof User>
): Promise<AuthServiceResult> => {
  const accessToken = signAccessToken(String(user._id));
  const refreshToken = signRefreshToken(String(user._id));

  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  return {
    user: getPublicUser(user),
    accessToken,
    refreshToken,
  };
};

export const registerUser = async (
  data: RegisterInput
): Promise<AuthServiceResult> => {
  const existingUser = await User.findOne({
    $or: [
      { email: data.email },
      { username: data.username },
      ...(data.mobileNumber
        ? [{ mobileNumber: data.mobileNumber }]
        : []),
    ],
  });

  if (existingUser) {
    if (existingUser.email === data.email) throw new AppError("Email is already registered", 409);
    if (existingUser.username === data.username)  throw new AppError("Username is already taken", 409);
    throw new AppError("Mobile number is already registered", 409);
  }

  const passwordHash = await bcrypt.hash(
    data.password,
    SALT_ROUNDS
  );

  const user = await User.create({
    name: data.name,
    username: data.username,
    email: data.email,
    mobileNumber: data.mobileNumber,
    gender: data.gender ?? "PREFER_NOT_TO_SAY",
    passwordHash,
    role: "USER",
  });

  return createAuthResult(user);
};

export const loginUser = async (
  data: LoginInput
): Promise<AuthServiceResult> => {
  const identifier = data.identifier.toLowerCase();

  const user = await User.findOne({
    $or: [
      { email: identifier },
      { username: identifier },
    ],
  }).select("+passwordHash");

  if (!user) throw new AppError("Invalid email/username or password", 401)

  if (!user.isActive) throw new AppError("Your account has been deactivated", 403);

  const passwordValid = await bcrypt.compare(
    data.password,
    user.passwordHash
  );

  if (!passwordValid) {
    throw new AppError("Invalid email/username or password", 401);
  }

  user.lastLoginAt = new Date();

  return createAuthResult(user);
};

export const refreshUserToken = async (token: string) => {
  let decoded;

  try {
    decoded = verifyRefreshToken(token);
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  const oldHash = hashToken(token);

  const user = await User.findById(decoded.sub)
    .select("+refreshTokenHash");

  if (
    !user ||
    !user.isActive ||
    !user.refreshTokenHash ||
    user.refreshTokenHash !== oldHash
  )  throw new AppError("Refresh token has been revoked", 401);

  const newAccessToken = signAccessToken(String(user._id));
  const newRefreshToken = signRefreshToken(String(user._id));

  const updatedUser = await User.findOneAndUpdate(
    {
      _id: user._id,
      refreshTokenHash: oldHash,
      isActive: true,
    },
    {
      $set: {
        refreshTokenHash: hashToken(newRefreshToken),
      },
    },
    {
      new: true,
    }
  );

  if (!updatedUser) {
    throw new AppError("Refresh token is no longer valid", 401);
  }

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

export const logoutUser = async (token?: string): Promise<void> => {
  if (!token) return;

  try {
    const decoded = verifyRefreshToken(token);

    await User.findOneAndUpdate(
      {
        _id: decoded.sub,
        refreshTokenHash: hashToken(token),
      },
      {
        $set: {
          refreshTokenHash: null,
        },
      }
    );
  } catch (error) {
    if (error instanceof AppError) throw error;
  }
};

export const getCurrentUser = async (
  authenticatedUser: AuthenticatedUser
): Promise<PublicUser> => {
  const user = await User.findById(authenticatedUser.id);

  if (!user || !user.isActive)  throw new AppError("User account not found or inactive", 404);

  return getPublicUser(user);
};







export const updateCurrentUser = async (
  authenticatedUser: AuthenticatedUser,
  data: UpdateProfileInput
): Promise<PublicUser> => {
  const user = await User.findById(authenticatedUser.id);

  if (!user || !user.isActive) {
    throw new AppError("User account not found or inactive", 404);
  }
  if (data.username && data.username !== user.username) {
    const existingUsername = await User.findOne({
      username: data.username,
      _id: { $ne: user._id },
    });

    if (existingUsername) {
      throw new AppError("Username is already taken", 409);
    }
  }

  if (
    data.mobileNumber &&
    data.mobileNumber !== user.mobileNumber
  ) {
    const existingMobile = await User.findOne({
      mobileNumber: data.mobileNumber,
      _id: { $ne: user._id },
    });

    if (existingMobile) {
      throw new AppError("Mobile number is already registered", 409);
    }
  }

  const allowedFields: (keyof UpdateProfileInput)[] = [
    "name",
    "username",
    "mobileNumber",
    "gender",
    "avatarUrl",
    "bio",
  ];

  allowedFields.forEach((field) => {
    if (data[field] !== undefined) {
      user.set(field, data[field]);
    }
  });

  await user.save();

  return getPublicUser(user);
};
