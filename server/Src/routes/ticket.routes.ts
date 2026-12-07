
import { Router } from "express";

import {
  createTicket,
  getMyTickets,
  getMyTicketById,
  updateMyTicket,
  deleteMyTicket,
  getAllTickets,
  updateTicketStatus,
} from "../controller/ticket.controller.js";

import {
  protect,
  authorize,
} from "../middlewares/auth.middleware.js";

const router = Router();

router.use(protect);

router.post("/", createTicket);

router.get("/my-tickets", getMyTickets);

router.get("/my-tickets/:id", getMyTicketById);

router.patch("/my-tickets/:id", updateMyTicket);

router.delete("/my-tickets/:id", deleteMyTicket);

router.get(
  "/admin/all",
  authorize("ADMIN"),
  getAllTickets
);

router.patch(
  "/admin/:id/status",
  authorize("ADMIN"),
  updateTicketStatus
);

export default router;
