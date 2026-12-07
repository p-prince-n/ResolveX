
import { useMemo, useState } from "react";
import {
  Search,
  Ticket,
  Clock3,
  CheckCircle2,
  CircleDot,
  AlertTriangle,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Filter,
  RefreshCw,
  User,
  Mail,
  CalendarDays,
  MessageSquare,
  MoreHorizontal,
} from "lucide-react";

type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
type TicketPriority = "LOW" | "MEDIUM" | "HIGH";

interface AdminTicket {
  _id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  createdBy: {
    _id: string;
    name: string;
    username: string;
    email: string;
    avatarUrl?: string;
  };
}

const initialTickets: AdminTicket[] = [
  {
    _id: "TKT-2026-1048",
    title: "Unable to update profile information",
    description:
      "I am trying to update my profile information, but after clicking the save button, nothing happens. I have tried multiple times, but the changes are not saved.",
    priority: "HIGH",
    status: "OPEN",
    createdAt: "2026-12-06T09:30:00",
    updatedAt: "2026-12-06T09:30:00",
    createdBy: {
      _id: "USR001",
      name: "Rahul Sharma",
      username: "rahul_sharma",
      email: "rahul@example.com",
    },
  },
  {
    _id: "TKT-2026-1047",
    title: "Payment receipt not received",
    description:
      "The payment was successful, but I have not received the payment receipt in my registered email.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
    createdAt: "2026-12-05T13:15:00",
    updatedAt: "2026-12-06T10:15:00",
    createdBy: {
      _id: "USR002",
      name: "Priya Patel",
      username: "priya_patel",
      email: "priya@example.com",
    },
  },
  {
    _id: "TKT-2026-1046",
    title: "Login issue on mobile browser",
    description:
      "I am getting logged out whenever I refresh the page on my mobile browser. Please help me resolve this issue.",
    priority: "HIGH",
    status: "RESOLVED",
    createdAt: "2026-12-04T10:00:00",
    updatedAt: "2026-12-05T12:00:00",
    createdBy: {
      _id: "USR003",
      name: "Amit Verma",
      username: "amit_verma",
      email: "amit@example.com",
    },
  },
  {
    _id: "TKT-2026-1045",
    title: "Request to change registered email",
    description:
      "I want to change my registered email address. Please guide me through the process.",
    priority: "LOW",
    status: "OPEN",
    createdAt: "2026-12-03T16:45:00",
    updatedAt: "2026-12-03T16:45:00",
    createdBy: {
      _id: "USR004",
      name: "Neha Singh",
      username: "neha_singh",
      email: "neha@example.com",
    },
  },
  {
    _id: "TKT-2026-1044",
    title: "Dashboard loading slowly",
    description:
      "The dashboard takes a very long time to load, especially when I open it on a mobile device.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
    createdAt: "2026-12-02T11:20:00",
    updatedAt: "2026-12-04T15:20:00",
    createdBy: {
      _id: "USR005",
      name: "Karan Mehta",
      username: "karan_mehta",
      email: "karan@example.com",
    },
  },
  {
    _id: "TKT-2026-1043",
    title: "Notification preferences",
    description:
      "I want to change my email notification preferences and stop receiving promotional emails.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-12-01T08:40:00",
    updatedAt: "2026-12-02T09:30:00",
    createdBy: {
      _id: "USR006",
      name: "Sneha Joshi",
      username: "sneha_joshi",
      email: "sneha@example.com",
    },
  },
  {
    _id: "TKT-2026-1042",
    title: "Unable to download invoice",
    description:
      "The invoice download button is not working. I need the invoice for my recent transaction.",
    priority: "HIGH",
    status: "OPEN",
    createdAt: "2026-11-29T14:10:00",
    updatedAt: "2026-11-29T14:10:00",
    createdBy: {
      _id: "USR007",
      name: "Vikram Shah",
      username: "vikram_shah",
      email: "vikram@example.com",
    },
  },
  {
    _id: "TKT-2026-1041",
    title: "Account verification query",
    description:
      "I have submitted my documents for verification but my account is still showing pending.",
    priority: "MEDIUM",
    status: "RESOLVED",
    createdAt: "2026-11-27T12:00:00",
    updatedAt: "2026-11-28T12:00:00",
    createdBy: {
      _id: "USR008",
      name: "Anjali Gupta",
      username: "anjali_gupta",
      email: "anjali@example.com",
    },
  },
  {
    _id: "TKT-2026-1040",
    title: "Unable to access account settings",
    description:
      "The account settings page displays an error whenever I try to open it.",
    priority: "HIGH",
    status: "IN_PROGRESS",
    createdAt: "2026-11-26T10:30:00",
    updatedAt: "2026-11-27T11:00:00",
    createdBy: {
      _id: "USR009",
      name: "Rohan Desai",
      username: "rohan_desai",
      email: "rohan@example.com",
    },
  },
  {
    _id: "TKT-2026-1039",
    title: "Update contact number",
    description:
      "I need to update my registered contact number on my account.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-11-25T15:00:00",
    updatedAt: "2026-11-26T10:00:00",
    createdBy: {
      _id: "USR010",
      name: "Pooja Nair",
      username: "pooja_nair",
      email: "pooja@example.com",
    },
  },
];

const statusStyles: Record<TicketStatus, string> = {
  OPEN:
    "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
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

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));

const formatDateTime = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

export default function AdminTicketsPage() {
  const [tickets, setTickets] = useState<AdminTicket[]>(initialTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("NEWEST");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [selectedTicket, setSelectedTicket] =
    useState<AdminTicket | null>(null);
  const [menuTicket, setMenuTicket] = useState<string | null>(null);

  const stats = useMemo(() => ({
    total: tickets.length,
    open: tickets.filter((t) => t.status === "OPEN").length,
    inProgress: tickets.filter((t) => t.status === "IN_PROGRESS").length,
    resolved: tickets.filter((t) => t.status === "RESOLVED").length,
    high: tickets.filter((t) => t.priority === "HIGH").length,
  }), [tickets]);

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...tickets]
      .filter((ticket) => {
        const matchesSearch =
          !query ||
          ticket.title.toLowerCase().includes(query) ||
          ticket._id.toLowerCase().includes(query) ||
          ticket.createdBy.name.toLowerCase().includes(query) ||
          ticket.createdBy.email.toLowerCase().includes(query);

        const matchesStatus =
          statusFilter === "ALL" || ticket.status === statusFilter;

        const matchesPriority =
          priorityFilter === "ALL" ||
          ticket.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => {
        const difference =
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime();

        return sortOrder === "NEWEST" ? -difference : difference;
      });
  }, [tickets, search, statusFilter, priorityFilter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const updateStatus = (id: string, status: TicketStatus) => {
    setTickets((previous) =>
      previous.map((ticket) =>
        ticket._id === id
          ? { ...ticket, status, updatedAt: new Date().toISOString() }
          : ticket
      )
    );

    setSelectedTicket((previous) =>
      previous?._id === id
        ? {
            ...previous,
            status,
            updatedAt: new Date().toISOString(),
          }
        : previous
    );

    setMenuTicket(null);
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
      icon: Ticket,
      style:
        "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
    },
    {
      label: "Open tickets",
      value: stats.open,
      icon: CircleDot,
      style:
        "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
    },
    {
      label: "In progress",
      value: stats.inProgress,
      icon: Clock3,
      style:
        "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      icon: CheckCircle2,
      style:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 dark:bg-[#0B0712] dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Heading */}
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

          <button
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-[#392A47] dark:bg-[#130D1C] dark:text-slate-300 dark:hover:bg-[#21172B]"
          >
            <RefreshCw size={16} />
            Reset filters
          </button>
        </div>

        {/* Stats */}
        <section className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.style}`}>
                    <Icon size={21} />
                  </div>
                  <span className="text-xs text-slate-400">All time</span>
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

        {/* High priority alert */}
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
                  There are {stats.high} high priority tickets in the system.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                changePriorityFilter("HIGH");
              }}
              className="sm:ml-auto text-left text-sm font-semibold text-rose-700 hover:underline dark:text-rose-300"
            >
              View high priority tickets
            </button>
          </div>
        )}

        {/* Ticket management */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">

          {/* Filters */}
          <div className="space-y-4 border-b border-slate-100 p-5 dark:border-[#30213E] sm:p-6">
            <div>
              <h2 className="font-semibold">All support tickets</h2>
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
                {filteredTickets.length} matching tickets
              </p>
              {(search || statusFilter !== "ALL" || priorityFilter !== "ALL") && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-semibold text-violet-600 hover:underline dark:text-violet-300"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-[#0F0917] dark:text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-semibold">Ticket details</th>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Created</th>
                  <th className="px-5 py-4 font-semibold">Priority</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-[#30213E]">
                {paginatedTickets.map((ticket) => (
                  <tr
                    key={ticket._id}
                    className="transition hover:bg-slate-50/70 dark:hover:bg-[#1A1124]"
                  >
                    <td className="px-5 py-4">
                      <p className="max-w-[230px] truncate text-sm font-semibold">
                        {ticket.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {ticket._id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium">
                        {ticket.createdBy.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {ticket.createdBy.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {formatDate(ticket.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <span className={`text-xs font-bold ${priorityStyles[ticket.priority]}`}>
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={ticket.status}
                        onChange={(e) =>
                          updateStatus(ticket._id, e.target.value as TicketStatus)
                        }
                        className={`max-w-[145px] rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[ticket.status]}`}
                      >
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In progress</option>
                        <option value="RESOLVED">Resolved</option>
                      </select>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedTicket(ticket)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-violet-600 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {paginatedTickets.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <Ticket size={30} className="mx-auto text-slate-300 dark:text-slate-600" />
                      <p className="mt-3 text-sm font-semibold">No tickets found</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="divide-y divide-slate-100 dark:divide-[#30213E] md:hidden">
            {paginatedTickets.map((ticket) => (
              <article key={ticket._id} className="space-y-4 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{ticket.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{ticket._id}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[ticket.status]}`}>
                    {ticket.status.replace("_", " ")}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <User size={14} />
                  <span>{ticket.createdBy.name}</span>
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
                    onClick={() => setSelectedTicket(ticket)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-300"
                  >
                    <Eye size={14} /> View details
                  </button>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
                    Update status
                  </label>
                  <select
                    value={ticket.status}
                    onChange={(e) =>
                      updateStatus(ticket._id, e.target.value as TicketStatus)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                  >
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>
                </div>
              </article>
            ))}

            {paginatedTickets.length === 0 && (
              <div className="px-4 py-12 text-center text-sm text-slate-500">
                No tickets match your filters.
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex flex-col gap-4 border-t border-slate-100 px-4 py-4 dark:border-[#30213E] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Showing{" "}
                {filteredTickets.length === 0
                  ? 0
                  : (currentPage - 1) * pageSize + 1}
                {" - "}
                {Math.min(currentPage * pageSize, filteredTickets.length)}
                {" of "}
                {filteredTickets.length}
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
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#392A47] dark:text-slate-300 dark:hover:bg-[#21172B]"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Ticket details modal */}
      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedTicket(null)}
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
                <h2 id="ticket-modal-title" className="mt-1 font-semibold">
                  {selectedTicket._id}
                </h2>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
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
                  <p className="text-xs text-slate-400">Priority</p>
                  <p className={`mt-2 text-sm font-bold ${priorityStyles[selectedTicket.priority]}`}>
                    {selectedTicket.priority}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-[#0D0814]">
                  <p className="text-xs text-slate-400">Current status</p>
                  <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTicket.status]}`}>
                    {selectedTicket.status.replace("_", " ")}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 dark:border-[#392A47]">
                <h4 className="text-sm font-semibold">Customer information</h4>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {selectedTicket.createdBy.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      @{selectedTicket.createdBy.username}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Mail size={15} />
                  {selectedTicket.createdBy.email}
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
                  onChange={(e) =>
                    updateStatus(
                      selectedTicket._id,
                      e.target.value as TicketStatus
                    )
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                >
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedTicket(null)}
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
