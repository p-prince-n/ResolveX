
import { randomBytes } from "crypto";

import User from "../models/user.model.ts";
import { firebaseAdminAuth } from "../config/firebase.ts";
import { AppError } from "../utils/app-error.ts";
import type { AuthServiceResult } from "../types/auth.types.ts";

import {
  signAccessToken,
  signRefreshToken,
} from "../utils/jwt.ts";

import { hashToken } from "../utils/token.ts";

const generateUsername = async (
  displayName: string | undefined,
  email: string
): Promise<string> => {
  const base =
    (displayName || email.split("@")[0])
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "")
      .slice(0, 20) || "user";

  for (let attempt = 0; attempt < 5; attempt++) {
    const suffix = randomBytes(3).toString("hex");
    const username = `${base}_${suffix}`;

    const exists = await User.exists({ username });

    if (!exists) return username;
  }

  throw new AppError("Could not generate a unique username", 500);
};

export const googleSignIn = async (
  idToken: string
): Promise<AuthServiceResult> => {
  let decodedToken;

  try {
    decodedToken = await firebaseAdminAuth.verifyIdToken(
      idToken,
      true
    );
  } catch {
    throw new AppError("Invalid or expired Google identity token", 401);
  }

  const {
    uid,
    email,
    email_verified,
    name,
    picture,
    firebase,
  } = decodedToken;

  if (firebase?.sign_in_provider !== "google.com") {
    throw new AppError("Please sign in using Google", 401);
  }

  if (!email || !email_verified) {
    throw new AppError("A verified Google email is required", 403);
  }

  const normalizedEmail = email.toLowerCase();

  let user = await User.findOne({
    firebaseUid: uid,
  }).select("+firebaseUid");

  if (user) {
    if (!user.isActive) {
      throw new AppError("Your account has been deactivated", 403);
    }

    if (!user.authProviders.includes("GOOGLE")) {
      throw new AppError("Google sign-in is not enabled for this account", 403);
    }
  } else {
    user = await User.findOne({
      email: normalizedEmail,
    });

    if (user) {
      if (!user.isActive) {
        throw new AppError("Your account has been deactivated", 403);
      }

      if (!email_verified) {
        throw new AppError("Email verification is required", 403);
      }

      if (
        user.firebaseUid &&
        user.firebaseUid !== uid
      ) {
        throw new AppError(
          "This email is already linked to another Google account",
          409
        );
      }

      user.firebaseUid = uid;

      if (!user.authProviders.includes("GOOGLE")) {
        user.authProviders.push("GOOGLE");
      }

      if (
        picture &&
        user.avatarUrl.includes("dicebear.com")
      ) {
        user.avatarUrl = picture;
      }

    } else {
      const username = await generateUsername(name, normalizedEmail);

      user = await User.create({
        name: name?.trim() || normalizedEmail.split("@")[0],
        username,
        email: normalizedEmail,
        firebaseUid: uid,
        authProviders: ["GOOGLE"],
        avatarUrl:
          picture ||
          `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
            name || normalizedEmail
          )}`,
        role: "USER",
        gender: "PREFER_NOT_TO_SAY",
        isActive: true,
        passwordHash: undefined,
      });
    }
  }

  user.lastLoginAt = new Date();

  const accessToken = signAccessToken(String(user._id));
  const refreshToken = signRefreshToken(String(user._id));

  user.refreshTokenHash = hashToken(refreshToken);

  await user.save();

  return {
    user: {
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
    },
    accessToken,
    refreshToken,
  };
};