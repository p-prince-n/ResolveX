
export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED"

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" ;

export interface TicketUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl: string;
}

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdBy: TicketUser | string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTicketInput {
  title: string;
  description: string;
  category: string;
  priority: TicketPriority;
}

export interface UpdateTicketInput {
  ticketId: string;
  data: Partial<CreateTicketInput>;
}

export interface UpdateTicketStatusInput {
  ticketId: string;
  status: TicketStatus;
}

export interface TicketQueryParams {
  status?: TicketStatus;
  priority?: TicketPriority;
  search?: string;
  page?: number;
  limit?: number;
}

export interface TicketPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface TicketListResponse {
  tickets: Ticket[];
  pagination: TicketPagination;
}

export interface TicketApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface TicketState {
  tickets: Ticket[];
  selectedTicket: Ticket | null;
  pagination: TicketPagination | null;

  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;

  error: string | null;
  message: string | null;
}
