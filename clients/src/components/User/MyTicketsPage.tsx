import { useEffect, useMemo, useState } from "react";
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
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteMyTicket,
  getMyTickets,
  updateMyTicket,
} from "../../features/ticket/ticketThunks";
import {
  clearTicketError,
  clearTicketMessage,
} from "../../features/ticket/ticketSlice";
import { useAppSelector } from "../../redux/hooks/useAppSelector";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch";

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
  const dispatch = useAppDispatch();

  const { tickets, isUpdating, isDeleting } = useAppSelector(
    (state) => state.ticket,
  );

  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM" as Ticket["priority"],
  });

  const [editError, setEditError] = useState<string | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    dispatch(getMyTickets({ page: 1, limit: 100 }));
  }, [dispatch]);

  const [activeStatus, setActiveStatus] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [menuTicket, setMenuTicket] = useState<string | null>(null);
  const [deleteTicket, setDeleteTicket] = useState<Ticket | null>(null);

  const pageSize = 6;

  const counts = useMemo(
    () => ({
      ALL: tickets.length,
      OPEN: tickets.filter((t) => t.status === "OPEN").length,
      IN_PROGRESS: tickets.filter((t) => t.status === "IN_PROGRESS").length,
      RESOLVED: tickets.filter((t) => t.status === "RESOLVED").length,
    }),
    [tickets],
  );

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
    currentPage * pageSize,
  );

  const changeStatus = (status: string) => {
    setActiveStatus(status);
    setPage(1);
  };

  const changePriority = (priority: string) => {
    setPriorityFilter(priority);
    setPage(1);
  };

  const handleDelete = async () => {
    if (!deleteTicket || isDeleting) return;

    try {
      await dispatch(deleteMyTicket(deleteTicket._id)).unwrap();

      setDeleteTicket(null);
      setMenuTicket(null);
    } catch (error) {
      console.error("Delete ticket failed:", error);
    }
  };

  const tabs = [
    { id: "ALL", label: "All tickets", count: counts.ALL },
    { id: "OPEN", label: "Open", count: counts.OPEN },
    { id: "IN_PROGRESS", label: "In progress", count: counts.IN_PROGRESS },
    { id: "RESOLVED", label: "Resolved", count: counts.RESOLVED },
  ];

  // OPEN EDIT MODAL
  const handleEditClick = (ticket: Ticket) => {
    if (ticket.status !== "OPEN") return;

    setEditingTicket(ticket);

    setEditForm({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
    });

    setEditError(null);
    dispatch(clearTicketError());
    dispatch(clearTicketMessage());

    setIsEditOpen(true);
    setMenuTicket(null);
  };

  // CLOSE EDIT MODAL
  const closeEditModal = () => {
    if (isUpdating) return;

    setIsEditOpen(false);
    setEditingTicket(null);
    setEditError(null);
  };

  const handleEditChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleUpdateTicket = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingTicket) return;

    const title = editForm.title.trim();
    const description = editForm.description.trim();

    if (!title || !description) {
      setEditError("Title and description are required.");
      return;
    }

    if (title.length < 3) {
      setEditError("Title must contain at least 3 characters.");
      return;
    }

    if (description.length < 10) {
      setEditError("Description must contain at least 10 characters.");
      return;
    }

    try {
      const data= {
        title,
        description,
        priority: editForm.priority,
      };

      await dispatch(
        updateMyTicket({
          ticketId: editingTicket._id,
          data,
        }),
      ).unwrap();

      setIsEditOpen(false);
      setEditingTicket(null);
      setEditError(null);
    } catch (err) {
      setEditError(
        typeof err === "string"
          ? err
          : "Failed to update ticket. Please try again.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-6 transition-colors sm:px-6 sm:py-8 lg:px-8 dark:bg-[#0B0712]">
      <div className="mx-auto max-w-7xl">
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
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.bg}`}
                  >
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">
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

                  <span
                    className={`rounded-md px-1.5 py-0.5 text-xs ${
                      activeStatus === tab.id
                        ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                        : "bg-slate-100 text-slate-500 dark:bg-[#24182F] dark:text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-187.5 text-left">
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
                      <td className="max-w-87.5 px-5 py-4">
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
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${priority.className}`}
                        >
                          <PriorityIcon size={15} />
                          {priority.label}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                          />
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
                                menuTicket === ticket._id ? null : ticket._id,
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
                                    onClick={() => handleEditClick(ticket)}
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
                          menuTicket === ticket._id ? null : ticket._id,
                        )
                      }
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#30213E]"
                      aria-label="Ticket actions"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                      />
                      {status.label}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${priority.className}`}
                    >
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
                <span
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusConfig[selectedTicket.status].className}`}
                >
                  {statusConfig[selectedTicket.status].label}
                </span>

                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${priorityConfig[selectedTicket.priority].className}`}
                >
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

        {deleteTicket && (
          <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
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
                Are you sure you want to delete "{deleteTicket.title}"? This
                action cannot be undone.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteTicket(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleDelete}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {isEditOpen && editingTicket && (
          <div
            className="fixed inset-0 z-70 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-5"
            onClick={closeEditModal}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-ticket-title"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-[#40304F] dark:bg-[#130D1C]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-medium text-violet-600 dark:text-violet-400">
                    <Pencil size={15} />
                    Edit support request
                  </div>

                  <h2
                    id="edit-ticket-title"
                    className="text-xl font-bold text-slate-900 dark:text-white"
                  >
                    Update ticket
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    #{editingTicket._id}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isUpdating}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 disabled:opacity-50 dark:hover:bg-[#30213E]"
                  aria-label="Close edit modal"
                >
                  <X size={19} />
                </button>
              </div>
              <form onSubmit={handleUpdateTicket} className="space-y-5">
                <div>
                  <label
                    htmlFor="edit-title"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Ticket title
                  </label>

                  <input
                    id="edit-title"
                    name="title"
                    type="text"
                    value={editForm.title}
                    onChange={handleEditChange}
                    placeholder="Enter ticket title"
                    maxLength={100}
                    required
                    disabled={isUpdating}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60 dark:border-[#352542] dark:bg-[#0B0712] dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-description"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Description
                  </label>

                  <textarea
                    id="edit-description"
                    name="description"
                    value={editForm.description}
                    onChange={handleEditChange}
                    placeholder="Describe your issue..."
                    rows={5}
                    maxLength={2000}
                    required
                    disabled={isUpdating}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 disabled:opacity-60 dark:border-[#352542] dark:bg-[#0B0712] dark:text-white"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {editForm.description.length}/2000
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="edit-priority"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Priority
                  </label>

                  <select
                    id="edit-priority"
                    name="priority"
                    value={editForm.priority}
                    onChange={handleEditChange}
                    disabled={isUpdating}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-violet-500 disabled:opacity-60 dark:border-[#352542] dark:bg-[#0B0712] dark:text-white"
                  >
                    <option value="LOW">Low priority</option>
                    <option value="MEDIUM">Medium priority</option>
                    <option value="HIGH">High priority</option>
                  </select>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-500/20 dark:bg-amber-500/5">
                  <div className="flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                    <Clock3 size={15} />
                    Ticket status: Open
                  </div>

                  <p className="mt-1 text-xs text-amber-700/80 dark:text-amber-400/70">
                    Only open tickets can be edited.
                  </p>
                </div>

                {editError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
                  >
                    {editError}
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end dark:border-[#30213E]">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    disabled={isUpdating}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isUpdating}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save changes
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
