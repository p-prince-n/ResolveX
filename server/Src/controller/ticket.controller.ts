import type { RequestHandler } from "express";

import * as ticketService from "../services/ticket.service.js";

import {
  createTicketSchema,
  updateTicketSchema,
  updateTicketStatusSchema,
  ticketQuerySchema,
} from "../validators/ticket.validator.js";

import { AppError } from "../utils/app-error.ts";

export const createTicket: RequestHandler = async (req, res, next) => {
  try {
    const validatedData = createTicketSchema.safeParse(req.body);

    if (!validatedData.success) {
      throw new AppError(
        validatedData.error.issues[0]?.message || "Invalid ticket data",
        400,
      );
    }

    const ticket = await ticketService.createTicket(
      req.user!.id,
      validatedData.data,
    );

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyTickets: RequestHandler = async (req, res, next) => {
  try {
    const validatedQuery = ticketQuerySchema.safeParse(req.query);

    if (!validatedQuery.success) {
      throw new AppError(
        validatedQuery.error.issues[0]?.message || "Invalid query",
        400,
      );
    }

    const result = await ticketService.getMyTickets(
      req.user!.id,
      validatedQuery.data,
    );

    res.status(200).json({
      success: true,
      message: "Tickets fetched successfully",
      data: result.tickets,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyTicketById: RequestHandler = async (req, res, next) => {
  try {
    const ticket = await ticketService.getMyTicketById(
      req.user!.id,
      String(req.params.id),
    );

    res.status(200).json({
      success: true,
      message: "Ticket fetched successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const updateMyTicket: RequestHandler = async (req, res, next) => {
  try {
    const validatedData = updateTicketSchema.safeParse(req.body);

    if (!validatedData.success) {
      throw new AppError(
        validatedData.error.issues[0]?.message || "Invalid ticket data",
        400,
      );
    }

    const ticket = await ticketService.updateMyTicket(
      req.user!.id,
      String(req.params.id),
      validatedData.data,
    );

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMyTicket: RequestHandler = async (req, res, next) => {
  try {
    const result = await ticketService.deleteMyTicket(
      req.user!.id,
      String(req.params.id),
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllTickets: RequestHandler = async (req, res, next) => {
  try {
    const validatedQuery = ticketQuerySchema.safeParse(req.query);

    if (!validatedQuery.success) {
      throw new AppError(
        validatedQuery.error.issues[0]?.message || "Invalid query",
        400,
      );
    }

    const result = await ticketService.getAllTickets(validatedQuery.data);

    res.status(200).json({
      success: true,
      message: "All tickets fetched successfully",
      data: result.tickets,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTicketStatus: RequestHandler = async (req, res, next) => {
  try {
    const validatedData = updateTicketStatusSchema.safeParse(req.body);

    if (!validatedData.success) {
      throw new AppError(
        validatedData.error.issues[0]?.message || "Invalid status",
        400,
      );
    }

    const ticket = await ticketService.updateTicketStatus(
      String(req.params.id),
      validatedData.data,
    );

    res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};
