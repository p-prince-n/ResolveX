import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Search,
  Ticket as TicketIcon,
  Clock3,
  CheckCircle2,
  CircleDot,
  AlertTriangle,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
  User,
  Mail,
  CalendarDays,
  Loader2,
  AlertCircle,
} from "lucide-react";

import type {
  TicketStatus,
  TicketPriority,
} from "../../types/ticketTypes";

import { useAppSelector } from "../../redux/hooks/useAppSelector";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch";

import {
  getAllTickets,
  updateTicketStatus,
} from "../../features/ticket/ticketThunks";


const statusStyles: Record<TicketStatus, string> = {
  OPEN: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",

  IN_PROGRESS:
    "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20",

  RESOLVED:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
};

const priorityStyles: Record<TicketPriority, string> = {
  LOW: "text-slate-500 dark:text-slate-400",
  MEDIUM: "text-amber-600 dark:text-amber-400",
  HIGH: "text-rose-600 dark:text-rose-400",
};

const formatDate = (date: string) => {
  if (!date) return "N/A";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const formatDateTime = (date: string) => {
  if (!date) return "N/A";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export default function AdminTicketsPage() {
  const dispatch = useAppDispatch();
  const {
    tickets,
    pagination,
    isLoading,
    isUpdating,
    error,
  } = useAppSelector((state) => state.ticket);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(
    null
  );

  const selectedTicket = useMemo(
    () => tickets.find((ticket) => ticket._id === selectedTicketId) ?? null,
    [tickets, selectedTicketId]
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      dispatch(
        getAllTickets({
          page,
          limit: pageSize,
          search: search.trim() || undefined,
          status:
            statusFilter === "ALL"
              ? undefined
              : (statusFilter as TicketStatus),
          priority:
            priorityFilter === "ALL"
              ? undefined
              : (priorityFilter as TicketPriority),
        })
      );
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [
    dispatch,
    page,
    pageSize,
    search,
    statusFilter,
    priorityFilter,
  ]);

  const displayedTickets = useMemo(() => {
    const result = [...tickets];

    result.sort((a, b) => {
      const difference =
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime();

      return sortOrder === "NEWEST" ? -difference : difference;
    });

    return result;
  }, [tickets, sortOrder]);
  const stats = useMemo(
    () => ({
      total: pagination?.total ?? 0,
      open: tickets.filter((t) => t.status === "OPEN").length,
      inProgress: tickets.filter((t) => t.status === "IN_PROGRESS").length,
      resolved: tickets.filter((t) => t.status === "RESOLVED").length,
      high: tickets.filter((t) => t.priority === "HIGH").length,
    }),
    [tickets, pagination]
  );

  const totalPages = pagination?.totalPages ?? 1;

  const currentPage = pagination?.page ?? page;
  const refreshTickets = useCallback(() => {
    dispatch(
      getAllTickets({
        page,
        limit: pageSize,
        search: search.trim() || undefined,
        status:
          statusFilter === "ALL"
            ? undefined
            : (statusFilter as TicketStatus),
        priority:
          priorityFilter === "ALL"
            ? undefined
            : (priorityFilter as TicketPriority),
      })
    );
  }, [
    dispatch,
    page,
    pageSize,
    search,
    statusFilter,
    priorityFilter,
  ]);

  const handleStatusChange = async (
    ticketId: string,
    status: TicketStatus
  ) => {
    try {
      await dispatch(
        updateTicketStatus({
          ticketId,
          status,
        })
      ).unwrap();
    } catch (err) {
      console.error("Failed to update ticket status:", err);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setPriorityFilter("ALL");
    setSortOrder("NEWEST");
    setPage(1);
  };

  const changeStatusFilter = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  const changePriorityFilter = (value: string) => {
    setPriorityFilter(value);
    setPage(1);
  };

  const statCards = [
    {
      label: "Total tickets",
      value: stats.total,
      icon: TicketIcon,
      style:
        "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
    },
    {
      label: "Open (this page)",
      value: stats.open,
      icon: CircleDot,
      style:
        "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
    },
    {
      label: "In progress (this page)",
      value: stats.inProgress,
      icon: Clock3,
      style:
        "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
    },
    {
      label: "Resolved (this page)",
      value: stats.resolved,
      icon: CheckCircle2,
      style:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 dark:bg-[#0B0712] dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
              ADMINISTRATION
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Manage Tickets
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Review customer requests and manage their progress.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={refreshTickets}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-[#392A47] dark:bg-[#130D1C] dark:text-slate-300 dark:hover:bg-[#21172B]"
            >
              <RefreshCw
                size={16}
                className={isLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-[#392A47] dark:bg-[#130D1C] dark:text-slate-300 dark:hover:bg-[#21172B]"
            >
              <RefreshCw size={16} />
              Reset
            </button>
          </div>
        </div>

        <section className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.style}`}
                  >
                    <Icon size={21} />
                  </div>

                  <span className="text-xs text-slate-400">
                    {item.label === "Total tickets"
                      ? "All tickets"
                      : "Current page"}
                  </span>
                </div>

                <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>

                <p className="mt-1 text-3xl font-bold tabular-nums">
                  {item.value}
                </p>
              </div>
            );
          })}
        </section>

        {stats.high > 0 && (
          <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-400/20 dark:bg-rose-400/[0.07] sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-rose-100 p-2 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300">
                <AlertTriangle size={19} />
              </div>

              <div>
                <p className="text-sm font-semibold text-rose-800 dark:text-rose-300">
                  High priority tickets need attention
                </p>

                <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300/70">
                  {stats.high} high priority tickets on this page.
                </p>
              </div>
            </div>

            <button
              onClick={() => changePriorityFilter("HIGH")}
              className="text-left text-sm font-semibold text-rose-700 hover:underline dark:text-rose-300 sm:ml-auto"
            >
              View high priority tickets
            </button>
          </div>
        )}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">
          <div className="space-y-4 border-b border-slate-100 p-5 dark:border-[#30213E] sm:p-6">
            <div>
              <h2 className="font-semibold">
                All support tickets
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Search, filter and update customer tickets.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              <div className="relative sm:col-span-2 lg:col-span-1">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search tickets or users..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => changeStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
              >
                <option value="ALL">All statuses</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="RESOLVED">Resolved</option>
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => changePriorityFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
              >
                <option value="ALL">All priorities</option>
                <option value="HIGH">High priority</option>
                <option value="MEDIUM">Medium priority</option>
                <option value="LOW">Low priority</option>
              </select>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
              >
                <option value="NEWEST">Newest first</option>
                <option value="OLDEST">Oldest first</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <Filter size={13} className="mr-1 inline" />

                {pagination?.total ?? 0} matching tickets
              </p>

              {(search ||
                statusFilter !== "ALL" ||
                priorityFilter !== "ALL") && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
          {error && (
            <div className="m-5 flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300">
              <AlertCircle size={18} className="shrink-0" />

              <span>{error}</span>

              <button
                onClick={refreshTickets}
                className="ml-auto font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}
          {isLoading && (
            <div className="flex items-center justify-center gap-3 py-16 text-sm text-slate-500 dark:text-slate-400">
              <Loader2 size={22} className="animate-spin text-violet-500" />
              Loading tickets...
            </div>
          )}
          {!isLoading && (
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-237.5 text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-[#0F0917] dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-4 font-semibold">
                      Ticket details
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Customer
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Created
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Priority
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-5 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-[#30213E]">
                  {displayedTickets.map((ticket) => (
                    <tr
                      key={ticket._id}
                      className="transition hover:bg-slate-50/70 dark:hover:bg-[#1A1124]"
                    >
                      <td className="px-5 py-4">
                        <p className="max-w-57.5 truncate text-sm font-semibold">
                          {ticket.title}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {ticket._id}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium">
                          {ticket.createdBy?.name ?? "Unknown user"}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {ticket.createdBy?.email ?? "N/A"}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                        {formatDate(ticket.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`text-xs font-bold ${priorityStyles[ticket.priority]}`}
                        >
                          {ticket.priority}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <select
                          value={ticket.status}
                          disabled={isUpdating}
                          onChange={(e) =>
                            handleStatusChange(
                              ticket._id,
                              e.target.value as TicketStatus
                            )
                          }
                          className={`max-w-36.25 rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none disabled:opacity-50 ${statusStyles[ticket.status]}`}
                        >
                          <option value="OPEN">Open</option>
                          <option value="IN_PROGRESS">In progress</option>
                          <option value="RESOLVED">Resolved</option>
                        </select>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelectedTicketId(ticket._id)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-violet-600 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}

                  {displayedTickets.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-16 text-center">
                        <TicketIcon
                          size={30}
                          className="mx-auto text-slate-300 dark:text-slate-600"
                        />

                        <p className="mt-3 text-sm font-semibold">
                          No tickets found
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {!isLoading && (
            <div className="divide-y divide-slate-100 dark:divide-[#30213E] md:hidden">
              {displayedTickets.map((ticket) => (
                <article
                  key={ticket._id}
                  className="space-y-4 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {ticket.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {ticket._id}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[ticket.status]}`}
                    >
                      {ticket.status.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <User size={14} />

                    <span>
                      {ticket.createdBy?.name ?? "Unknown user"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs">
                      <span className={priorityStyles[ticket.priority]}>
                        {ticket.priority} priority
                      </span>

                      <span className="text-slate-400">
                        {formatDate(ticket.createdAt)}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedTicketId(ticket._id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-300"
                    >
                      <Eye size={14} />
                      View details
                    </button>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                      Update status
                    </label>

                    <select
                      value={ticket.status}
                      disabled={isUpdating}
                      onChange={(e) =>
                        handleStatusChange(
                          ticket._id,
                          e.target.value as TicketStatus
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-500 disabled:opacity-50 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                    >
                      <option value="OPEN">Open</option>
                      <option value="IN_PROGRESS">In progress</option>
                      <option value="RESOLVED">Resolved</option>
                    </select>
                  </div>
                </article>
              ))}

              {displayedTickets.length === 0 && (
                <div className="px-4 py-12 text-center text-sm text-slate-500">
                  No tickets match your filters.
                </div>
              )}
            </div>
          )}

         
          {!isLoading && (
            <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-4 dark:border-[#30213E] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Showing{" "}
                  {pagination && pagination.total > 0
                    ? (currentPage - 1) * pageSize + 1
                    : 0}
                  {" - "}
                  {Math.min(
                    currentPage * pageSize,
                    pagination?.total ?? 0
                  )}
                  {" of "}
                  {pagination?.total ?? 0}
                </span>

                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 outline-none dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                >
                  <option value={5}>5 / page</option>
                  <option value={6}>6 / page</option>
                  <option value={10}>10 / page</option>
                  <option value={20}>20 / page</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#392A47] dark:text-slate-300 dark:hover:bg-[#21172B]"
                >
                  <ChevronLeft size={17} />
                </button>

                <span className="min-w-20 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#392A47] dark:text-slate-300 dark:hover:bg-[#21172B]"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedTicketId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ticket-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-[#392A47] dark:bg-[#130D1C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5 dark:border-[#30213E] dark:bg-[#130D1C]">
              <div>
                <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                  TICKET DETAILS
                </p>

                <h2
                  id="ticket-modal-title"
                  className="mt-1 font-semibold"
                >
                  {selectedTicket._id}
                </h2>
              </div>

              <button
                onClick={() => setSelectedTicketId(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-[#251A30]"
                aria-label="Close ticket details"
              >
                <X size={19} />
              </button>
            </div>
            <div className="space-y-6 p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-semibold">
                  {selectedTicket.title}
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {selectedTicket.description}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#0D0814]">
                  <p className="text-xs text-slate-400">
                    Priority
                  </p>

                  <p
                    className={`mt-2 text-sm font-bold ${priorityStyles[selectedTicket.priority]}`}
                  >
                    {selectedTicket.priority}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#0D0814]">
                  <p className="text-xs text-slate-400">
                    Current status
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTicket.status]}`}
                  >
                    {selectedTicket.status.replace("_", " ")}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 dark:border-[#392A47]">
                <h4 className="text-sm font-semibold">
                  Customer information
                </h4>

                <div className="mt-4 flex items-center gap-3">
                  {selectedTicket.createdBy?.avatarUrl ? (
                    <img
                      src={selectedTicket.createdBy.avatarUrl}
                      alt={selectedTicket.createdBy.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                      <User size={20} />
                    </div>
                  )}

                  <div>
                    <p className="text-sm font-semibold">
                      {selectedTicket.createdBy?.name ?? "Unknown user"}
                    </p>

                    <p className="text-xs text-slate-400">
                      @{selectedTicket.createdBy?.username ?? "unknown"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Mail size={15} />

                  {selectedTicket.createdBy?.email ?? "N/A"}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <CalendarDays size={16} />

                  <span>
                    Created: {formatDateTime(selectedTicket.createdAt)}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <Clock3 size={16} />

                  <span>
                    Updated: {formatDateTime(selectedTicket.updatedAt)}
                  </span>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-5 dark:border-[#30213E]">
                <label className="mb-2 block text-sm font-semibold">
                  Update ticket status
                </label>

                <select
                  value={selectedTicket.status}
                  disabled={isUpdating}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedTicket._id,
                      e.target.value as TicketStatus
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-50 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                >
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>

                {isUpdating && (
                  <p className="mt-2 flex items-center gap-2 text-xs text-violet-600 dark:text-violet-400">
                    <Loader2 size={14} className="animate-spin" />
                    Updating ticket status...
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedTicketId(null)}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Close details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}