
import type { Types } from "mongoose";

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED";

export interface CreateTicketInput {
  title: string;
  description: string;
  priority: TicketPriority;
}

export interface UpdateTicketInput {
  title?: string;
  description?: string;
  priority?: TicketPriority;
}

export interface UpdateTicketStatusInput {
  status: TicketStatus;
}

export interface TicketQuery {
  status?: TicketStatus;
  priority?: TicketPriority;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ITicket {
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
