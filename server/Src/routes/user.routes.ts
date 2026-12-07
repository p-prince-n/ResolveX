
import { Router } from "express";

import { getAllUsers } from "../controller/user.controller.ts";

import {
  protect,
  authorize,
} from "../middlewares/auth.middleware.ts";

const router = Router();

router.get(
  "/",
  protect,
  authorize("ADMIN"),
  getAllUsers
);

export default router;
