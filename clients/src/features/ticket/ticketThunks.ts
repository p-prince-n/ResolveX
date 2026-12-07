import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axios";

import type {
  Ticket,
  TicketListResponse,
  TicketQueryParams,
  CreateTicketInput,
  UpdateTicketInput,
  UpdateTicketStatusInput,
  TicketApiResponse,
  TicketPagination,
} from "../../types/ticketTypes";
import { AxiosError } from "axios";

export const createTicket = createAsyncThunk<
  Ticket,
  CreateTicketInput,
  { rejectValue: string }
>("ticket/createTicket", async (data, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post<TicketApiResponse<Ticket>>(
      "/tickets",
      data,
    );

    return response.data.data;
  } catch (error: unknown) {
    return rejectWithValue(
      error instanceof AxiosError
        ? error.response?.data?.message
        : "Failed to create ticket",
    );
  }
});

export const getMyTicketById = createAsyncThunk<
  Ticket,
  string,
  { rejectValue: string }
>("ticket/getMyTicketById", async (ticketId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<TicketApiResponse<Ticket>>(
      `/tickets/my-tickets/${ticketId}`,
    );

    return response.data.data;
  } catch (error: unknown) {
    return rejectWithValue(
      error instanceof AxiosError
        ? error.response?.data?.message
        : "Failed to fetch ticket",
    );
  }
});

// GET MY TICKETS
export const getMyTickets = createAsyncThunk<
  TicketListResponse,
  TicketQueryParams | undefined,
  { rejectValue: string }
>("ticket/getMyTickets", async (params, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<
      TicketApiResponse<Ticket[]> & {
        pagination: TicketPagination;
      }
    >("/tickets/my-tickets", { params });

    return {
      tickets: response.data.data,
      pagination: response.data.pagination,
    };
  } catch (error: unknown) {
    return rejectWithValue(
      error instanceof AxiosError
        ? error.response?.data?.message
        : "Failed to fetch your tickets",
    );
  }
});

export const updateMyTicket = createAsyncThunk<
  Ticket,
  UpdateTicketInput,
  { rejectValue: string }
>("ticket/updateMyTicket", async ({ ticketId, data }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.patch<TicketApiResponse<Ticket>>(
      `/tickets/my-tickets/${ticketId}`,
      data,
    );

    return response.data.data;
  } catch (error: unknown) {
    return rejectWithValue(
      error instanceof AxiosError
        ? error.response?.data?.message
        : "Failed to update ticket",
    );
  }
});

export const deleteMyTicket = createAsyncThunk<
  { ticketId: string; message: string },
  string,
  { rejectValue: string }
>("ticket/deleteMyTicket", async (ticketId, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.delete<TicketApiResponse<null>>(
      `/tickets/my-tickets/${ticketId}`,
    );

    return {
      ticketId,
      message: response.data.message || "Ticket deleted successfully",
    };
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete ticket",
      );
    }

    return rejectWithValue("Failed to delete ticket");
  }
});

export const getAllTickets = createAsyncThunk<
  TicketListResponse,
  TicketQueryParams | undefined,
  { rejectValue: string }
>("ticket/getAllTickets", async (params, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get<
      TicketApiResponse<Ticket[]> & {
        pagination: TicketPagination;
      }
    >("/tickets/admin/all", { params });

    return {
      tickets: response.data.data,
      pagination: response.data.pagination,
    };
  } catch (error: unknown) {
    return rejectWithValue(
      error instanceof AxiosError
        ? error.response?.data?.message
        : "Failed to fetch all tickets",
    );
  }
});

export const updateTicketStatus = createAsyncThunk<
  Ticket,
  UpdateTicketStatusInput,
  { rejectValue: string }
>(
  "ticket/updateTicketStatus",
  async ({ ticketId, status }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch<TicketApiResponse<Ticket>>(
        `/tickets/admin/${ticketId}/status`,
        { status },
      );

      return response.data.data;
    } catch (error: unknown) {
      return rejectWithValue(
        error instanceof AxiosError
          ? error.response?.data?.message
          : "Failed to update ticket status",
      );
    }
  },
);
