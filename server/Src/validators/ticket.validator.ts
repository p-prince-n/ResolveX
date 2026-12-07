
import { z } from "zod";

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters")
    .max(2000, "Description cannot exceed 2000 characters"),

  priority: z
    .enum(["LOW", "MEDIUM", "HIGH"])
    .default("MEDIUM"),
});

export const updateTicketSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3)
      .max(100)
      .optional(),

    description: z
      .string()
      .trim()
      .min(10)
      .max(2000)
      .optional(),

    priority: z
      .enum(["LOW", "MEDIUM", "HIGH"])
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required"
  );

export const updateTicketStatusSchema = z.object({
  status: z.enum([
    "OPEN",
    "IN_PROGRESS",
    "RESOLVED",
  ]),
});

export const ticketQuerySchema = z.object({
  status: z
    .enum(["OPEN", "IN_PROGRESS", "RESOLVED"])
    .optional(),

  priority: z
    .enum(["LOW", "MEDIUM", "HIGH"])
    .optional(),

  search: z
    .string()
    .trim()
    .max(100)
    .optional(),

  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(10),
});

export type CreateTicketValidator = z.infer<
  typeof createTicketSchema
>;

export type UpdateTicketValidator = z.infer<
  typeof updateTicketSchema
>;

export type UpdateTicketStatusValidator = z.infer<
  typeof updateTicketStatusSchema
>;

export type TicketQueryValidator = z.infer<
  typeof ticketQuerySchema
>;
