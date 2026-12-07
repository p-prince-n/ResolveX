import { createSlice } from "@reduxjs/toolkit";

import type { TicketState } from "../../types/ticketTypes";

import {
  createTicket,
  getMyTickets,
  getMyTicketById,
  updateMyTicket,
  deleteMyTicket,
  getAllTickets,
  updateTicketStatus,
} from "./ticketThunks";

const initialState: TicketState = {
  tickets: [],
  selectedTicket: null,
  pagination: null,

  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,

  error: null,
  message: null,
};

const ticketSlice = createSlice({
  name: "ticket",
  initialState,

  reducers: {
    clearTicketError: (state) => {
      state.error = null;
    },

    clearTicketMessage: (state) => {
      state.message = null;
    },

    clearSelectedTicket: (state) => {
      state.selectedTicket = null;
    },

    clearTickets: (state) => {
      state.tickets = [];
      state.selectedTicket = null;
      state.pagination = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE TICKET
      .addCase(createTicket.pending, (state) => {
        state.isCreating = true;
        state.error = null;
        state.message = null;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.isCreating = false;
        state.message = "Ticket created successfully";

        state.tickets.unshift(action.payload);

        if (state.pagination) {
          state.pagination.total += 1;
        }
      })
      .addCase(createTicket.rejected, (state, action) => {
        state.isCreating = false;
        state.error = action.payload || "Failed to create ticket";
      })

      // GET MY TICKETS
      .addCase(getMyTickets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMyTickets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tickets = action.payload.tickets;
        state.pagination = action.payload.pagination;
      })
      .addCase(getMyTickets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch tickets";
      })

      // GET SINGLE TICKET
      .addCase(getMyTicketById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMyTicketById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedTicket = action.payload;
      })
      .addCase(getMyTicketById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch ticket";
      })

      // UPDATE MY TICKET
      .addCase(updateMyTicket.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateMyTicket.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.message = "Ticket updated successfully";

        const index = state.tickets.findIndex(
          (ticket) => ticket._id === action.payload._id,
        );

        if (index !== -1) {
          state.tickets[index] = action.payload;
        }

        if (state.selectedTicket?._id === action.payload._id) {
          state.selectedTicket = action.payload;
        }
      })
      .addCase(updateMyTicket.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload || "Failed to update ticket";
      })

      // DELETE MY TICKET
      .addCase(deleteMyTicket.pending, (state) => {
        state.isDeleting = true;
        state.error = null;
        state.message = null;
      })
      .addCase(deleteMyTicket.fulfilled, (state, action) => {
        state.isDeleting = false;
        state.message = action.payload.message;

        state.tickets = state.tickets.filter(
          (ticket) => ticket._id !== action.payload.ticketId,
        );

        if (state.selectedTicket?._id === action.payload.ticketId) {
          state.selectedTicket = null;
        }

        if (state.pagination) {
          state.pagination.total = Math.max(0, state.pagination.total - 1);
        }
      })
      .addCase(deleteMyTicket.rejected, (state, action) => {
        state.isDeleting = false;
        state.error = action.payload || "Failed to delete ticket";
      })

      // ADMIN: GET ALL TICKETS
      .addCase(getAllTickets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllTickets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tickets = action.payload.tickets;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllTickets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to fetch tickets";
      })

      // ADMIN: UPDATE TICKET STATUS
      .addCase(updateTicketStatus.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
        state.message = null;
      })
      .addCase(updateTicketStatus.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.message = "Ticket status updated successfully";

        const index = state.tickets.findIndex(
          (ticket) => ticket._id === action.payload._id,
        );

        if (index !== -1) {
          state.tickets[index] = action.payload;
        }

        if (state.selectedTicket?._id === action.payload._id) {
          state.selectedTicket = action.payload;
        }
      })
      .addCase(updateTicketStatus.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload || "Failed to update ticket status";
      });
  },
});

export const {
  clearTicketError,
  clearTicketMessage,
  clearSelectedTicket,
  clearTickets,
} = ticketSlice.actions;

export default ticketSlice.reducer;
