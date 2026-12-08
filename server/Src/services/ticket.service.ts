import mongoose from "mongoose";
import Ticket from "../models/ticket.model.ts";
import { AppError } from "../utils/app-error.ts";

import type {
  CreateTicketValidator,
  UpdateTicketValidator,
  UpdateTicketStatusValidator,
  TicketQueryValidator,
} from "../validators/ticket.validator.js";
import User from "../models/user.model.ts";

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const createTicket = async (
  userId: string,
  data: CreateTicketValidator,
) => {
  const ticket = await Ticket.create({
    ...data,
    createdBy: userId,
    status: "OPEN",
  });

  return ticket;
};

export const getMyTickets = async (
  userId: string,
  query: TicketQueryValidator,
) => {
  const { status, priority, search, page, limit } = query;

  const filter: Record<string, unknown> = {
    createdBy: userId,
  };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  if (search) {
    filter.title = {
      $regex: escapeRegex(search),
      $options: "i",
    };
  }

  const skip = (page - 1) * limit;

  const [tickets, total] = await Promise.all([
    Ticket.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("createdBy", "name username email avatarUrl")
      .lean(),

    Ticket.countDocuments(filter),
  ]);

  return {
    tickets,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    },
  };
};

export const getMyTicketById = async (userId: string, ticketId: string) => {
  if (!mongoose.isValidObjectId(ticketId)) {
    throw new AppError("Invalid ticket ID", 400);
  }

  const ticket = await Ticket.findOne({
    _id: ticketId,
    createdBy: userId,
  }).populate("createdBy", "name username email avatarUrl");

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};

export const updateMyTicket = async (
  userId: string,
  ticketId: string,
  data: UpdateTicketValidator,
) => {
  if (!mongoose.isValidObjectId(ticketId)) {
    throw new AppError("Invalid ticket ID", 400);
  }

  const ticket = await Ticket.findOneAndUpdate(
    {
      _id: ticketId,
      createdBy: userId,
      status: "OPEN",
    },
    {
      $set: data,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (ticket) return ticket;

  const existingTicket = await Ticket.findOne({
    _id: ticketId,
    createdBy: userId,
  });

  if (!existingTicket) {
    throw new AppError("Ticket not found", 404);
  }

  throw new AppError("You can only edit tickets with OPEN status", 403);
};

export const deleteMyTicket = async (userId: string, ticketId: string) => {
  if (!mongoose.isValidObjectId(ticketId)) {
    throw new AppError("Invalid ticket ID", 400);
  }

  const ticket = await Ticket.findOneAndDelete({
    _id: ticketId,
    createdBy: userId,
    status: "OPEN",
  });

  if (ticket) {
    return { message: "Ticket deleted successfully" };
  }

  const existingTicket = await Ticket.findOne({
    _id: ticketId,
    createdBy: userId,
  });

  if (!existingTicket) {
    throw new AppError("Ticket not found", 404);
  }

  throw new AppError("You can only delete tickets with OPEN status", 403);
};

export const getAllTickets = async (query: TicketQueryValidator) => {
  const { status, priority, search, page, limit } = query;

  const filter: Record<string, any> = {};

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  if (search?.trim()) {
    const searchRegex = {
      $regex: escapeRegex(search.trim()),
      $options: "i",
    };
    const matchingUsers = await User.find({
      $or: [{ name: searchRegex }, { username: searchRegex }, { email: searchRegex }],
    })
      .select("_id")
      .lean();

    const userIds = matchingUsers.map((user) => user._id);
    filter.$or = [{ title: searchRegex }, { createdBy: { $in: userIds } }];
  }

  const skip = (page - 1) * limit;

  const [tickets, total] = await Promise.all([
    Ticket.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("createdBy", "name username email avatarUrl")
      .lean(),

    Ticket.countDocuments(filter),
  ]);

  return {
    tickets,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    },
  };
};

export const updateTicketStatus = async (
  ticketId: string,
  data: UpdateTicketStatusValidator,
) => {
  if (!mongoose.isValidObjectId(ticketId)) {
    throw new AppError("Invalid ticket ID", 400);
  }

  const ticket = await Ticket.findByIdAndUpdate(
    ticketId,
    {
      $set: {
        status: data.status,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};
