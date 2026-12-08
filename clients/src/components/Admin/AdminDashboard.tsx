import { useMemo, useState, useEffect } from "react";
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Ticket,
  Clock3,
  CheckCircle2,
  CircleDot,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Search,
  CalendarDays,
  BarChart3,
} from "lucide-react";
import { useAppSelector } from "../../redux/hooks/useAppSelector";
import { useAppDispatch } from "../../redux/hooks/useAppDispatch";
import { getAllUsers } from "../../features/admin/adminThunk";
import { getAllTickets } from "../../features/ticket/ticketThunks";

export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";

export interface ProfileUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  mobileNumber?: string;
  gender: Gender;
  avatarUrl: string;
  bio: string;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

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

interface AdminDashboardProps {
  onViewUsers?: () => void;
  onViewTickets?: () => void;
  onViewUser?: (user: ProfileUser) => void;
  onViewTicket?: (ticket: AdminTicket) => void;
}

const statusConfig: Record<
  TicketStatus,
  {
    label: string;
    color: string;
    dot: string;
  }
> = {
  OPEN: {
    label: "Open",
    color:
      "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  IN_PROGRESS: {
    label: "In progress",
    color: "bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  RESOLVED: {
    label: "Resolved",
    color:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
};

const priorityColor: Record<TicketPriority, string> = {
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

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function AdminDashboard({
  onViewUsers,
  onViewTickets,
  onViewUser,
  onViewTicket,
}: AdminDashboardProps) {
  const users = useAppSelector((state) => state.admin.users);
  const tickets = useAppSelector((state) => state.ticket.tickets);
  const [ticketSearch, setTicketSearch] = useState("");
  const [ticketStatus, setTicketStatus] = useState("ALL");
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(
      getAllUsers({
        page: 1,
        limit: 100,
        search: "",
        role: "ALL",
        status: "ALL",
        gender: "ALL",
      }),
    );

    dispatch(
      getAllTickets({
        page: 1,
        limit: 100,
      }),
    );
  }, [dispatch]);

  const userStats = useMemo(() => {
    const total = users.length;
    const active = users.filter((user) => user.isActive).length;
    const inactive = total - active;
    const admins = users.filter((user) => user.role === "ADMIN").length;

    const gender = {
      male: users.filter((u) => u.gender === "MALE").length,
      female: users.filter((u) => u.gender === "FEMALE").length,
      other: users.filter(
        (u) => u.gender === "OTHER" || u.gender === "PREFER_NOT_TO_SAY",
      ).length,
    };

    return { total, active, inactive, admins, gender };
  }, [users]);

  const ticketStats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === "OPEN").length;
    const inProgress = tickets.filter((t) => t.status === "IN_PROGRESS").length;
    const resolved = tickets.filter((t) => t.status === "RESOLVED").length;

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

  const recentUsers = useMemo(
    () =>
      [...users]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 5),
    [users],
  );

  const recentTickets = useMemo(() => {
    const query = ticketSearch.trim().toLowerCase();

    return [...tickets]
      .filter((ticket) => {
        const matchesSearch =
          !query ||
          ticket.title.toLowerCase().includes(query) ||
          ticket._id.toLowerCase().includes(query) ||
          ticket.createdBy.name.toLowerCase().includes(query);

        const matchesStatus =
          ticketStatus === "ALL" || ticket.status === ticketStatus;

        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 5);
  }, [tickets, ticketSearch, ticketStatus]);

  const userCards = [
    {
      label: "Total users",
      value: userStats.total,
      icon: Users,
      style:
        "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
      helper: "Registered accounts",
    },
    {
      label: "Active users",
      value: userStats.active,
      icon: UserCheck,
      style:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
      helper: "Currently active",
    },
    {
      label: "Inactive users",
      value: userStats.inactive,
      icon: UserX,
      style: "bg-rose-100 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300",
      helper: "Deactivated accounts",
    },
    {
      label: "Administrators",
      value: userStats.admins,
      icon: ShieldCheck,
      style: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
      helper: "Admin accounts",
    },
  ];

  const ticketCards = [
    {
      label: "Total tickets",
      value: ticketStats.total,
      icon: Ticket,
      style:
        "bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
    },
    {
      label: "Open tickets",
      value: ticketStats.open,
      icon: CircleDot,
      style:
        "bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
    },
    {
      label: "In progress",
      value: ticketStats.inProgress,
      icon: Clock3,
      style: "bg-blue-100 text-blue-700 dark:bg-blue-400/10 dark:text-blue-300",
    },
    {
      label: "Resolved",
      value: ticketStats.resolved,
      icon: CheckCircle2,
      style:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors dark:bg-[#0B0712] dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">
              ADMINISTRATION
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Monitor users, support tickets and overall activity.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-500 dark:border-[#30213E] dark:bg-[#130D1C] dark:text-slate-400">
            <CalendarDays size={16} />
            <span>
              {new Intl.DateTimeFormat("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }).format(new Date())}
            </span>
          </div>
        </header>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">User overview</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Account registrations and user activity
              </p>
            </div>
            <button
              onClick={onViewUsers}
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:underline dark:text-violet-300"
            >
              All users <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
            {userCards.map((item) => {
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
                    <span className="text-xs text-slate-400">Users</span>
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
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Ticket overview</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Support requests and resolution progress
              </p>
            </div>
            <button
              onClick={onViewTickets}
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:underline dark:text-violet-300"
            >
              All tickets <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
            {ticketCards.map((item) => {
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
                    <span className="text-xs text-slate-400">Tickets</span>
                  </div>
                  <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-3xl font-bold tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Support requests
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C] sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">Ticket status</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Distribution of all support tickets
                </p>
              </div>
              <div className="rounded-lg bg-violet-50 p-2 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300">
                <BarChart3 size={19} />
              </div>
            </div>

            <div className="mt-7 space-y-6">
              {[
                {
                  label: "Open",
                  value: ticketStats.open,
                  color: "bg-amber-500",
                },
                {
                  label: "In progress",
                  value: ticketStats.inProgress,
                  color: "bg-blue-500",
                },
                {
                  label: "Resolved",
                  value: ticketStats.resolved,
                  color: "bg-emerald-500",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      {item.label}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {item.value}
                      <span className="ml-1 text-slate-400">
                        / {ticketStats.total}
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-[#251A30]">
                    <div
                      className={`h-full rounded-full transition-all ${item.color}`}
                      style={{
                        width: `${
                          ticketStats.total
                            ? (item.value / ticketStats.total) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-[#30213E]">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <TrendingUp size={16} className="text-emerald-500" />
                Resolution rate
              </div>
              <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {ticketStats.resolutionRate}%
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#30213E] dark:bg-[#130D1C] sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold">User distribution</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Gender distribution across registered accounts
                </p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300">
                <Users size={19} />
              </div>
            </div>

            <div className="mt-7 flex items-center gap-5">
              <div
                className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(
                    #8b5cf6 0% ${
                      userStats.total
                        ? (userStats.gender.male / userStats.total) * 100
                        : 0
                    }%,
                    #ec4899 ${
                      userStats.total
                        ? (userStats.gender.male / userStats.total) * 100
                        : 0
                    }% ${
                      userStats.total
                        ? ((userStats.gender.male + userStats.gender.female) /
                            userStats.total) *
                          100
                        : 0
                    }%,
                    #94a3b8 ${
                      userStats.total
                        ? ((userStats.gender.male + userStats.gender.female) /
                            userStats.total) *
                          100
                        : 0
                    }% 100%
                  )`,
                }}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white dark:bg-[#130D1C]">
                  <span className="text-2xl font-bold">{userStats.total}</span>
                  <span className="text-[10px] text-slate-400">Users</span>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-4">
                {[
                  {
                    label: "Male",
                    value: userStats.gender.male,
                    color: "bg-violet-500",
                  },
                  {
                    label: "Female",
                    value: userStats.gender.female,
                    color: "bg-pink-500",
                  },
                  {
                    label: "Other / not specified",
                    value: userStats.gender.other,
                    color: "bg-slate-400",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex min-w-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                        <span
                          className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-slate-100 pt-5 dark:border-[#30213E]">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">
                  Active account rate
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {userStats.total
                    ? Math.round((userStats.active / userStats.total) * 100)
                    : 0}
                  %
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-[#251A30]">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{
                    width: `${
                      userStats.total
                        ? (userStats.active / userStats.total) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5 dark:border-[#30213E] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="font-semibold">Recently registered users</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Latest accounts added to your platform
              </p>
            </div>
            <button
              onClick={onViewUsers}
              className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-300"
            >
              View all users <ArrowRight size={16} />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#30213E]">
            {recentUsers.map((user) => (
              <button
                key={user._id}
                onClick={() => onViewUser?.(user)}
                className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-slate-50 dark:hover:bg-[#1A1124] sm:px-6"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-10 w-10 shrink-0 rounded-full bg-slate-100 object-cover dark:bg-[#251A30]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                    {getInitials(user.name)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-slate-400">
                    {user.email}
                  </p>
                </div>

                <div className="hidden min-w-20 text-center sm:block">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      user.role === "ADMIN"
                        ? "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"
                        : "bg-slate-100 text-slate-600 dark:bg-[#251A30] dark:text-slate-300"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>

                <div className="hidden min-w-24 text-right sm:block">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      user.isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        user.isActive ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <span className="hidden text-xs text-slate-400 md:block">
                  {formatDate(user.createdAt)}
                </span>

                <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
              </button>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#30213E] dark:bg-[#130D1C]">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-[#30213E] sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold">Recent support tickets</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Latest requests submitted by users
                </p>
              </div>
              <button
                onClick={onViewTickets}
                className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 dark:text-violet-300"
              >
                View all tickets <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={ticketSearch}
                  onChange={(e) => setTicketSearch(e.target.value)}
                  placeholder="Search ticket or customer..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
                />
              </div>

              <select
                value={ticketStatus}
                onChange={(e) => setTicketStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-[#392A47] dark:bg-[#0B0712] dark:text-white"
              >
                <option value="ALL">All statuses</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#30213E]">
            {recentTickets.map((ticket) => (
              <button
                key={ticket._id}
                onClick={() => onViewTicket?.(ticket)}
                className="flex w-full flex-col gap-3 p-4 text-left transition hover:bg-slate-50 dark:hover:bg-[#1A1124] sm:flex-row sm:items-center sm:px-6"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">
                    {ticket.title}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                    <span>{ticket._id}</span>
                    <span>{ticket.createdBy.name}</span>
                    <span>{formatDate(ticket.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold ${priorityColor[ticket.priority]}`}
                  >
                    {ticket.priority}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold ${statusConfig[ticket.status].color}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusConfig[ticket.status].dot}`}
                    />
                    {statusConfig[ticket.status].label}
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-slate-400" />
                </div>
              </button>
            ))}

            {recentTickets.length === 0 && (
              <div className="py-12 text-center text-sm text-slate-500">
                No tickets found.
              </div>
            )}
          </div>
        </section>

        {ticketStats.high > 0 && (
          <section className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-400/20 dark:bg-rose-400/[0.07] sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-400/10 dark:text-rose-300">
              <AlertTriangle size={21} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-rose-800 dark:text-rose-300">
                High priority tickets require attention
              </h3>
              <p className="mt-1 text-xs text-rose-700 dark:text-rose-300/70">
                There are currently {ticketStats.high} high priority tickets.
                Review them to keep support requests moving.
              </p>
            </div>
            <button
              onClick={onViewTickets}
              className="inline-flex items-center gap-1 text-sm font-semibold text-rose-700 hover:underline dark:text-rose-300"
            >
              Review tickets <ArrowRight size={16} />
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
