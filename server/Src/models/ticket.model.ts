
import mongoose, { Schema, type Model } from "mongoose";
import type {
  ITicket,
  TicketPriority,
  TicketStatus,
} from "../types/ticket.types.js";

const ticketSchema = new Schema<ITicket>(
  {
    title: {
      type: String,
      required: [true, "Ticket title is required"],
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      required: [true, "Ticket description is required"],
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },

    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"] satisfies TicketPriority[],
      default: "MEDIUM",
      required: true,
    },

    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "RESOLVED"] satisfies TicketStatus[],
      default: "OPEN",
      required: true,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

ticketSchema.index({ createdBy: 1, createdAt: -1 });
ticketSchema.index({ status: 1, priority: 1 });
ticketSchema.index({ title: "text" });

const Ticket: Model<ITicket> =
  mongoose.models.Ticket ||
  mongoose.model<ITicket>("Ticket", ticketSchema);

export default Ticket;
