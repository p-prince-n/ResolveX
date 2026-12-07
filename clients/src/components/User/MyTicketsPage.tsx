
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Eye,
  FileText,
  Filter,
  LifeBuoy,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

// ------------------------------------
// TYPES
// ------------------------------------

type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
type TicketPriority = "LOW" | "MEDIUM" | "HIGH";

interface Ticket {
  _id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
}

// ------------------------------------
// DUMMY DATA
// ------------------------------------

const initialTickets: Ticket[] = [
  {
    _id: "TKT-2026-001",
    title: "Unable to login to my account",
    description:
      "I am getting an invalid credentials error even though I am entering the correct password.",
    priority: "HIGH",
    status: "IN_PROGRESS",
    createdAt: "2026-12-05T09:30:00",
    updatedAt: "2026-12-06T11:20:00",
  },
  {
    _id: "TKT-2026-002",
    title: "Payment deducted but order not confirmed",
    description:
      "The amount was deducted from my bank account but the order is still showing pending.",
    priority: "HIGH",
    status: "OPEN",
    createdAt: "2026-12-04T14:15:00",
    updatedAt: "2026-12-04T14:15:00",
  },
  {
    _id: "TKT-2026-003",
    title: "Profile picture is not updating",
    description:
      "I uploaded a new profile picture but the old image continues to appear.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-12-03T10:00:00",
    updatedAt: "2026-12-05T16:30:00",
  },
  {
    _id: "TKT-2026-004",
    title: "Unable to download invoice",
    description:
      "The invoice download button does not work on my dashboard.",
    priority: "MEDIUM",
    status: "OPEN",
    createdAt: "2026-12-02T12:45:00",
    updatedAt: "2026-12-02T12:45:00",
  },
  {
    _id: "TKT-2026-005",
    title: "Email verification link expired",
    description:
      "My verification link has expired and I cannot verify my email address.",
    priority: "MEDIUM",
    status: "IN_PROGRESS",
    createdAt: "2026-12-01T08:20:00",
    updatedAt: "2026-12-05T10:10:00",
  },
  {
    _id: "TKT-2026-006",
    title: "Request to update registered mobile number",
    description:
      "I want to change my registered mobile number in my account settings.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-11-29T15:00:00",
    updatedAt: "2026-12-01T13:00:00",
  },
  {
    _id: "TKT-2026-007",
    title: "Dashboard loading very slowly",
    description:
      "My dashboard takes a long time to load after signing in.",
    priority: "HIGH",
    status: "OPEN",
    createdAt: "2026-11-27T11:30:00",
    updatedAt: "2026-11-27T11:30:00",
  },
  {
    _id: "TKT-2026-008",
    title: "Notification preferences not saving",
    description:
      "Changes to notification settings are not being saved.",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-11-25T09:00:00",
    updatedAt: "2026-11-28T17:00:00",
  },
  {
    _id: "TKT-2026-009",
    title: "Two-factor authentication issue",
    description:
      "I am not receiving the verification code on my registered phone.",
    priority: "HIGH",
    status: "IN_PROGRESS",
    createdAt: "2026-11-22T12:00:00",
    updatedAt: "2026-11-25T10:30:00",
  },
  {
    _id: "TKT-2026-010",
    title: "Incorrect information on profile",
    description:
      "Some of my account details are displayed incorrectly.",
    priority: "MEDIUM",
    status: "RESOLVED",
    createdAt: "2026-11-20T10:00:00",
    updatedAt: "2026-11-22T14:00:00",
  },
];

// ------------------------------------
// HELPERS
// ------------------------------------

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const statusConfig = {
  OPEN: {
    label: "Open",
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
    dot: "bg-amber-500",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    dot: "bg-blue-500",
  },
  RESOLVED: {
    label: "Resolved",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
    dot: "bg-emerald-500",
  },
};

const priorityConfig = {
  LOW: {
    label: "Low",
    icon: ArrowDown,
    className: "text-emerald-600 dark:text-emerald-400",
  },
  MEDIUM: {
    label: "Medium",
    icon: ArrowRight,
    className: "text-amber-600 dark:text-amber-400",
  },
  HIGH: {
    label: "High",
    icon: ArrowUp,
    className: "text-rose-600 dark:text-rose-400",
  },
};

// ------------------------------------
// MAIN COMPONENT
// ------------------------------------

interface MyTicketsPageProps {
  onCreateTicket?: () => void;
  onViewTicket?: (ticket: Ticket) => void;
  onEditTicket?: (ticket: Ticket) => void;
}

export default function MyTicketsPage({
  onCreateTicket,
  onViewTicket,
  onEditTicket,
}: MyTicketsPageProps) {
  const [tickets, setTickets] = useState(initialTickets);

  const [activeStatus, setActiveStatus] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [menuTicket, setMenuTicket] = useState<string | null>(null);
  const [deleteTicket, setDeleteTicket] = useState<Ticket | null>(null);

  const pageSize = 6;

  // ------------------------------------
  // COUNTS
  // ------------------------------------

  const counts = useMemo(() => ({
    ALL: tickets.length,
    OPEN: tickets.filter((t) => t.status === "OPEN").length,
    IN_PROGRESS: tickets.filter((t) => t.status === "IN_PROGRESS").length,
    RESOLVED: tickets.filter((t) => t.status === "RESOLVED").length,
  }), [tickets]);

  // ------------------------------------
  // FILTERING
  // ------------------------------------

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesStatus =
        activeStatus === "ALL" || ticket.status === activeStatus;

      const matchesPriority =
        priorityFilter === "ALL" || ticket.priority === priorityFilter;

      const matchesSearch =
        ticket.title.toLowerCase().includes(search.toLowerCase()) ||
        ticket._id.toLowerCase().includes(search.toLowerCase());

      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [tickets, activeStatus, priorityFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / pageSize));

  const currentPage = Math.min(page, totalPages);

  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const changeStatus = (status: string) => {
    setActiveStatus(status);
    setPage(1);
  };

  const changePriority = (priority: string) => {
    setPriorityFilter(priority);
    setPage(1);
  };

  // ------------------------------------
  // DELETE
  // ------------------------------------

  const handleDelete = () => {
    if (!deleteTicket) return;

    setTickets((prev) =>
      prev.filter((ticket) => ticket._id !== deleteTicket._id)
    );

    setDeleteTicket(null);
    setMenuTicket(null);
  };

  // ------------------------------------
  // STATUS TABS
  // ------------------------------------

  const tabs = [
    { id: "ALL", label: "All tickets", count: counts.ALL },
    { id: "OPEN", label: "Open", count: counts.OPEN },
    { id: "IN_PROGRESS", label: "In progress", count: counts.IN_PROGRESS },
    { id: "RESOLVED", label: "Resolved", count: counts.RESOLVED },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-6 transition-colors sm:px-6 sm:py-8 lg:px-8 dark:bg-[#0B0712]">

      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}

        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <LifeBuoy size={15} />
              Support center
              <span>/</span>
              My tickets
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              My Tickets
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Keep track of your support requests and their progress.
            </p>
          </div>

          <button
            type="button"
            onClick={onCreateTicket}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 sm:w-auto"
          >
            <Plus size={18} />
            Create ticket
          </button>
        </div>

        {/* SUMMARY CARDS */}

        <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">

          {[
            {
              label: "Total tickets",
              count: counts.ALL,
              icon: FileText,
              color: "text-violet-600 dark:text-violet-400",
              bg: "bg-violet-100 dark:bg-violet-500/10",
              tab: "ALL",
            },
            {
              label: "Open",
              count: counts.OPEN,
              icon: Clock3,
              color: "text-amber-600 dark:text-amber-400",
              bg: "bg-amber-100 dark:bg-amber-500/10",
              tab: "OPEN",
            },
            {
              label: "In progress",
              count: counts.IN_PROGRESS,
              icon: Filter,
              color: "text-blue-600 dark:text-blue-400",
              bg: "bg-blue-100 dark:bg-blue-500/10",
              tab: "IN_PROGRESS",
            },
            {
              label: "Resolved",
              count: counts.RESOLVED,
              icon: LifeBuoy,
              color: "text-emerald-600 dark:text-emerald-400",
              bg: "bg-emerald-100 dark:bg-emerald-500/10",
              tab: "RESOLVED",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.label}
                onClick={() => changeStatus(item.tab)}
                className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-sm sm:p-5 ${
                  activeStatus === item.tab
                    ? "border-violet-300 bg-violet-50/70 dark:border-violet-500/40 dark:bg-[#191023]"
                    : "border-slate-200 bg-white dark:border-[#30213E] dark:bg-[#130D1C]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                    {item.label}
                  </span>
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.bg}`}>
                    <Icon size={18} className={item.color} />
                  </span>
                </div>

                <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
                  {item.count}
                </p>
              </button>
            );
          })}
        </div>

        {/* TICKETS CONTAINER */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">

          {/* FILTER HEADER */}

          <div className="border-b border-slate-200 p-4 sm:p-5 dark:border-[#30213E]">

            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">
                  Support requests
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {filteredTickets.length} tickets found
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                {/* SEARCH */}

                <div className="relative flex-1 sm:w-64">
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
                    placeholder="Search tickets..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-[#352542] dark:bg-[#0B0712] dark:text-white"
                  />
                </div>

                {/* PRIORITY */}

                <select
                  value={priorityFilter}
                  onChange={(e) => changePriority(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-violet-500 dark:border-[#352542] dark:bg-[#0B0712] dark:text-slate-200"
                >
                  <option value="ALL">All priorities</option>
                  <option value="LOW">Low priority</option>
                  <option value="MEDIUM">Medium priority</option>
                  <option value="HIGH">High priority</option>
                </select>
              </div>
            </div>

            {/* STATUS TABS */}

            <div className="flex gap-5 overflow-x-auto scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => changeStatus(tab.id)}
                  className={`flex shrink-0 items-center gap-2 border-b-2 pb-3 text-sm font-medium transition ${
                    activeStatus === tab.id
                      ? "border-violet-600 text-violet-700 dark:text-violet-400"
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {tab.label}

                  <span className={`rounded-md px-1.5 py-0.5 text-xs ${
                    activeStatus === tab.id
                      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                      : "bg-slate-100 text-slate-500 dark:bg-[#24182F] dark:text-slate-400"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP TABLE */}

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 dark:bg-[#100A17]">
                <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="px-5 py-4">Ticket details</th>
                  <th className="px-4 py-4">Priority</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Created</th>
                  <th className="px-4 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-[#30213E]">
                {paginatedTickets.map((ticket) => {
                  const status = statusConfig[ticket.status];
                  const priority = priorityConfig[ticket.priority];
                  const PriorityIcon = priority.icon;

                  return (
                    <tr
                      key={ticket._id}
                      className="transition hover:bg-slate-50/80 dark:hover:bg-[#1A1124]"
                    >
                      <td className="max-w-[350px] px-5 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            onViewTicket?.(ticket);
                          }}
                          className="text-left"
                        >
                          <p className="truncate text-sm font-semibold text-slate-800 hover:text-violet-600 dark:text-slate-200 dark:hover:text-violet-400">
                            {ticket.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            #{ticket._id}
                          </p>
                        </button>
                      </td>

                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${priority.className}`}>
                          <PriorityIcon size={15} />
                          {priority.label}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(ticket.createdAt)}
                      </td>

                      <td className="px-4 py-4 text-right">
                        <div className="relative inline-block">
                          <button
                            type="button"
                            onClick={() =>
                              setMenuTicket(
                                menuTicket === ticket._id ? null : ticket._id
                              )
                            }
                            aria-label="Ticket actions"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#30213E] dark:hover:text-white"
                          >
                            <MoreHorizontal size={19} />
                          </button>

                          {menuTicket === ticket._id && (
                            <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-[#40304F] dark:bg-[#1A1124]">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedTicket(ticket);
                                  setMenuTicket(null);
                                  onViewTicket?.(ticket);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#30213E]"
                              >
                                <Eye size={15} /> View details
                              </button>

                              {ticket.status === "OPEN" && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onEditTicket?.(ticket);
                                      setMenuTicket(null);
                                    }}
                                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-[#30213E]"
                                  >
                                    <Pencil size={15} /> Edit ticket
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setDeleteTicket(ticket);
                                      setMenuTicket(null);
                                    }}
                                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                                  >
                                    <Trash2 size={15} /> Delete ticket
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE TICKET CARDS */}

          <div className="divide-y divide-slate-100 md:hidden dark:divide-[#30213E]">
            {paginatedTickets.map((ticket) => {
              const status = statusConfig[ticket.status];
              const priority = priorityConfig[ticket.priority];
              const PriorityIcon = priority.icon;

              return (
                <div key={ticket._id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTicket(ticket);
                        onViewTicket?.(ticket);
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-sm font-semibold leading-5 text-slate-900 dark:text-white">
                        {ticket.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        #{ticket._id}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setMenuTicket(
                          menuTicket === ticket._id ? null : ticket._id
                        )
                      }
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#30213E]"
                      aria-label="Ticket actions"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>

                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${priority.className}`}>
                      <PriorityIcon size={14} />
                      {priority.label}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      Created {formatDate(ticket.createdAt)}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTicket(ticket);
                        onViewTicket?.(ticket);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400"
                    >
                      View details
                      <ChevronRight size={15} />
                    </button>
                  </div>

                  {menuTicket === ticket._id && (
                    <div className="mt-3 flex flex-wrap gap-2 rounded-xl bg-slate-50 p-2 dark:bg-[#0B0712]">
                      {ticket.status === "OPEN" && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onEditTicket?.(ticket);
                              setMenuTicket(null);
                            }}
                            className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300"
                          >
                            <Pencil size={14} /> Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setDeleteTicket(ticket);
                              setMenuTicket(null);
                            }}
                            className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-rose-600"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTicket(ticket);
                          setMenuTicket(null);
                          onViewTicket?.(ticket);
                        }}
                        className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-violet-600 dark:text-violet-400"
                      >
                        <Eye size={14} /> View
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* EMPTY STATE */}

          {paginatedTickets.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-[#24182F] dark:text-slate-500">
                <Search size={24} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">
                No tickets found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                We couldn't find any tickets matching your search or filters.
                Try changing your search criteria.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveStatus("ALL");
                  setPriorityFilter("ALL");
                  setPage(1);
                }}
                className="mt-4 text-sm font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* PAGINATION */}

          {filteredTickets.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-[#30213E]">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Showing{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {(currentPage - 1) * pageSize + 1}–
                  {Math.min(currentPage * pageSize, filteredTickets.length)}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {filteredTickets.length}
                </span>{" "}
                tickets
              </p>

              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
                >
                  <ChevronLeft size={15} />
                  Previous
                </button>

                <span className="px-2 text-xs text-slate-500 dark:text-slate-400">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* VIEW DETAILS MODAL */}

        {selectedTicket && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-5"
            onClick={() => setSelectedTicket(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ticket-modal-title"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-[#40304F] dark:bg-[#130D1C]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    #{selectedTicket._id}
                  </p>
                  <h2
                    id="ticket-modal-title"
                    className="mt-2 text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {selectedTicket.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#30213E]"
                  aria-label="Close details"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusConfig[selectedTicket.status].className}`}>
                  {statusConfig[selectedTicket.status].label}
                </span>

                <span className={`flex items-center gap-1 text-xs font-semibold ${priorityConfig[selectedTicket.priority].className}`}>
                  {priorityConfig[selectedTicket.priority].label} priority
                </span>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-[#30213E]">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Description
                </h3>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {selectedTicket.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-[#30213E]">
                <div>
                  <p className="text-xs text-slate-400">Created on</p>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {formatDate(selectedTicket.createdAt)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Last updated</p>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                    {formatDate(selectedTicket.updatedAt)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="mt-7 w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* DELETE CONFIRMATION */}

        {deleteTicket && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-title"
              className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-[#40304F] dark:bg-[#130D1C]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                <Trash2 size={21} />
              </div>

              <h3
                id="delete-title"
                className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
              >
                Delete this ticket?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Are you sure you want to delete "{deleteTicket.title}"?
                This action cannot be undone.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteTicket(null)}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex-1 rounded-xl bg-rose-600 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
