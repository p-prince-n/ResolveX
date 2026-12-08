
import { Router } from "express";

import * as authController from "../controller/auth.controller.ts";

import { protect } from "../middlewares/auth.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";

import {
  registerSchema,
  loginSchema,
  updateProfileSchema,
} from "../validators/auth.validator.ts";
import { googleAuthSchema } from "../validators/firebase-auth.validator.ts";

const router = Router();

router.post(
  "/register",
  validate(registerSchema),
  authController.register
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

router.post(
  "/refresh",
  authController.refresh
);

router.post(
  "/logout",
  protect,
  authController.logout
);

router.get(
  "/me",
  protect,
  authController.me
);
router.post(
  "/google",
  validate(googleAuthSchema),
  authController.googleAuth
);

router.patch(
  "/me",
  protect,
  validate(updateProfileSchema),
  authController.updateMe
);


export default router;
