
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  Search,
  Ticket,
  TrendingUp,
  AlertCircle,
  CircleDot,
  ChartNoAxesColumn,
} from "lucide-react";

type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
type TicketPriority = "LOW" | "MEDIUM" | "HIGH";

interface TicketItem {
  _id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
}

interface UserDashboardProps {
  onCreateTicket?: () => void;
  onViewAllTickets?: () => void;
  onViewTicket?: (ticket: TicketItem) => void;
}

const dummyTickets: TicketItem[] = [
  {
    _id: "TKT-2026-1048",
    title: "Unable to update my profile information",
    description: "The profile update button does not save my changes.",
    status: "OPEN",
    priority: "HIGH",
    createdAt: "2026-12-06T09:30:00",
  },
  {
    _id: "TKT-2026-1047",
    title: "Payment receipt not received",
    description: "I completed the payment but haven't received a receipt.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    createdAt: "2026-12-05T13:15:00",
  },
  {
    _id: "TKT-2026-1046",
    title: "Login issue on mobile browser",
    description: "I am getting logged out when refreshing the page.",
    status: "RESOLVED",
    priority: "HIGH",
    createdAt: "2026-12-04T10:00:00",
  },
  {
    _id: "TKT-2026-1045",
    title: "Request to change registered email",
    description: "I need help changing my registered email address.",
    status: "OPEN",
    priority: "LOW",
    createdAt: "2026-12-03T16:45:00",
  },
  {
    _id: "TKT-2026-1044",
    title: "Dashboard loading slowly",
    description: "The dashboard takes too long to load.",
    status: "IN_PROGRESS",
    priority: "MEDIUM",
    createdAt: "2026-12-02T11:20:00",
  },
  {
    _id: "TKT-2026-1043",
    title: "Notification preferences",
    description: "I want to update my email notification preferences.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-12-01T08:40:00",
  },
  {
    _id: "TKT-2026-1042",
    title: "Unable to download invoice",
    description: "The invoice download link is not working.",
    status: "RESOLVED",
    priority: "HIGH",
    createdAt: "2026-11-29T14:10:00",
  },
  {
    _id: "TKT-2026-1041",
    title: "Account verification query",
    description: "I need help with the account verification process.",
    status: "RESOLVED",
    priority: "MEDIUM",
    createdAt: "2026-11-27T12:00:00",
  },
];

const statusConfig = {
  OPEN: {
    label: "Open",
    className:
      "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
    dot: "bg-amber-500",
  },
  IN_PROGRESS: {
    label: "In progress",
    className:
      "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20",
    dot: "bg-blue-500",
  },
  RESOLVED: {
    label: "Resolved",
    className:
      "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
    dot: "bg-emerald-500",
  },
};

const priorityConfig = {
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

export default function UserDashboard({
  onCreateTicket,
  onViewAllTickets,
  onViewTicket,
}: UserDashboardProps) {
  const [tickets] = useState<TicketItem[]>(dummyTickets);
  const [search, setSearch] = useState("");

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "OPEN").length;
    const inProgress = tickets.filter(
      (t) => t.status === "IN_PROGRESS"
    ).length;
    const resolved = tickets.filter(
      (t) => t.status === "RESOLVED"
    ).length;

    const high = tickets.filter((t) => t.priority === "HIGH").length;
    const medium = tickets.filter((t) => t.priority === "MEDIUM").length;
    const low = tickets.filter((t) => t.priority === "LOW").length;

    return {
      total,
      open,
      inProgress,
      resolved,
      high,
      medium,
      low,
      resolutionRate: total ? Math.round((resolved / total) * 100) : 0,
    };
  }, [tickets]);

  const recentTickets = useMemo(() => {
    return [...tickets]
      .filter((ticket) =>
        `${ticket.title} ${ticket._id}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, 5);
  }, [tickets, search]);

  const statCards = [
    {
      label: "Total tickets",
      value: stats.total,
      helper: "All tickets submitted",
      icon: Ticket,
      iconStyle:
        "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
    },
    {
      label: "Open tickets",
      value: stats.open,
      helper: "Waiting for support",
      icon: CircleDot,
      iconStyle:
        "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
    },
    {
      label: "In progress",
      value: stats.inProgress,
      helper: "Currently being handled",
      icon: Activity,
      iconStyle:
        "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
    },
    {
      label: "Resolved",
      value: stats.resolved,
      helper: "Successfully completed",
      icon: CheckCircle2,
      iconStyle:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
    },
  ];

  const priorityItems = [
    { label: "High priority", value: stats.high, color: "bg-rose-500" },
    { label: "Medium priority", value: stats.medium, color: "bg-amber-500" },
    { label: "Low priority", value: stats.low, color: "bg-emerald-500" },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors dark:bg-[#0B0712] dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
              SUPPORT CENTER
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Here's an overview of your support requests.
            </p>
          </div>

          <button
            onClick={onCreateTicket}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 dark:focus:ring-offset-[#0B0712]"
          >
            <Plus size={18} />
            Create new ticket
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
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconStyle}`}
                  >
                    <Icon size={21} />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    Overview
                  </span>
                </div>
                <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 text-3xl font-bold tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-xs text-slate-400">{item.helper}</p>
              </div>
            );
          })}
        </section>

        {/* Overview panels */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Ticket status */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C] lg:col-span-2 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold">Ticket status overview</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Current progress of your support requests
                </p>
              </div>
              <div className="rounded-lg bg-violet-50 p-2 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300">
                <ChartNoAxesColumn size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-6">
              {[
                {
                  label: "Open",
                  value: stats.open,
                  color: "bg-amber-500",
                },
                {
                  label: "In progress",
                  value: stats.inProgress,
                  color: "bg-blue-500",
                },
                {
                  label: "Resolved",
                  value: stats.resolved,
                  color: "bg-emerald-500",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      {item.label}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {item.value}
                      <span className="ml-1 text-slate-400">
                        / {stats.total}
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-[#251A30]">
                    <div
                      className={`h-full rounded-full transition-all ${item.color}`}
                      style={{
                        width: `${
                          stats.total ? (item.value / stats.total) * 100 : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-4 border-t border-slate-100 pt-5 dark:border-[#30213E]">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <TrendingUp size={16} className="text-emerald-500" />
                <span>
                  <strong className="text-slate-900 dark:text-white">
                    {stats.resolutionRate}%
                  </strong>{" "}
                  resolution rate
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Clock3 size={16} className="text-violet-500" />
                <span>{stats.open + stats.inProgress} active tickets</span>
              </div>
            </div>
          </div>

          {/* Priority breakdown */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C] sm:p-6">
            <div>
              <h2 className="font-semibold">Priority breakdown</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Tickets by priority level
              </p>
            </div>

            <div className="mt-6 space-y-5">
              {priorityItems.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                  <span className="flex-1 text-sm text-slate-600 dark:text-slate-300">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-xl bg-slate-50 p-4 dark:bg-[#0D0814]">
              <div className="flex items-center gap-2 text-sm font-medium">
                <AlertCircle size={17} className="text-rose-500" />
                High priority tickets
              </div>
              <p className="mt-2 text-2xl font-bold">{stats.high}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Keep an eye on tickets that may need urgent attention.
              </p>
            </div>
          </div>
        </section>

        {/* Recent tickets */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-[#30213E] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="font-semibold">Recent tickets</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your latest support requests
              </p>
            </div>

            <div className="flex flex-col gap-2 min-[480px]:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tickets..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white min-[480px]:w-56"
                />
              </div>
              <button
                onClick={onViewAllTickets}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-[#392A47] dark:text-slate-300 dark:hover:bg-[#21172B]"
              >
                View all <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-[#0F0917] dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-semibold">Ticket</th>
                  <th className="px-6 py-4 font-semibold">Date created</th>
                  <th className="px-6 py-4 font-semibold">Priority</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#30213E]">
                {recentTickets.map((ticket) => (
                  <tr
                    key={ticket._id}
                    className="transition hover:bg-slate-50/70 dark:hover:bg-[#1A1124]"
                  >
                    <td className="px-6 py-4">
                      <p className="max-w-sm truncate text-sm font-semibold">
                        {ticket.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {ticket._id}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {formatDate(ticket.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-sm font-semibold ${priorityConfig[ticket.priority]}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${statusConfig[ticket.status].className}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusConfig[ticket.status].dot}`}
                        />
                        {statusConfig[ticket.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onViewTicket?.(ticket)}
                        className="rounded-lg px-3 py-2 text-sm font-semibold text-violet-600 transition hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))}
                {recentTickets.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      No matching tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile ticket list */}
          <div className="divide-y divide-slate-100 dark:divide-[#30213E] md:hidden">
            {recentTickets.map((ticket) => (
              <div key={ticket._id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{ticket.title}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {ticket._id}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusConfig[ticket.status].className}`}
                  >
                    {statusConfig[ticket.status].label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>{formatDate(ticket.createdAt)}</span>
                    <span
                      className={`font-semibold ${priorityConfig[ticket.priority]}`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                  <button
                    onClick={() => onViewTicket?.(ticket)}
                    className="text-xs font-semibold text-violet-600 dark:text-violet-300"
                  >
                    View details
                  </button>
                </div>
              </div>
            ))}
            {recentTickets.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-slate-500">
                No matching tickets found.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 dark:border-[#30213E] sm:flex-row sm:items-center sm:justify-between">
            <span>Showing {recentTickets.length} recent tickets</span>
            <button
              onClick={onViewAllTickets}
              className="inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-300"
            >
              Go to my tickets <ArrowUpRight size={14} />
            </button>
          </div>
        </section>

        {/* Bottom callout */}
        <section className="flex flex-col gap-4 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-400/20 dark:bg-violet-400/[0.07] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-2.5 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300">
              <FileText size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Need help with something else?
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Submit a new request and our support team will take a look.
              </p>
            </div>
          </div>
          <button
            onClick={onCreateTicket}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            Create a ticket <Plus size={17} />
          </button>
        </section>
      </div>
    </main>
  );
}
