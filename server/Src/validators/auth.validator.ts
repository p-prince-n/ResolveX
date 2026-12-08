
import { z } from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters")
  .max(72, "Password cannot exceed 72 characters")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Password is too long"
  );

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(60),

  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username must contain at least 3 characters")
    .max(30)
    .regex(
      /^[a-z0-9_]+$/,
      "Username can contain only lowercase letters, numbers and underscores"
    ),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email address")
    .max(254),

  password: passwordSchema,

  mobileNumber: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9]{10,15}$/,
      "Enter a valid mobile number"
    )
    .optional(),

  gender: z
    .enum([
      "MALE",
      "FEMALE",
      "OTHER",
      "PREFER_NOT_TO_SAY",
    ])
    .optional(),
});

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, "Email or username is required")
    .max(254),

  password: z
    .string()
    .min(1, "Password is required")
    .max(72),
});



export const updateProfileSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(60)
      .optional(),

    username: z
      .string()
      .trim()
      .toLowerCase()
      .min(3)
      .max(30)
      .regex(/^[a-z0-9_]+$/, "Invalid username format")
      .optional(),

    mobileNumber: z
      .string()
      .trim()
      .min(7)
      .max(20)
      .optional(),

    gender: z
      .enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"])
      .optional(),

    avatarUrl: z
      .string()
      .trim()
      .url()
      .max(2048)
      .optional(),

    bio: z
      .string()
      .trim()
      .max(200)
      .optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field is required" }
  );
