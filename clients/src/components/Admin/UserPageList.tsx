
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Users,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  UserRound,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { dummyUsers, type ProfileUser } from "../../types";



type RoleFilter = "ALL" | "ADMIN" | "USER";
type StatusFilter = "ALL" | "ACTIVE" | "INACTIVE";
type GenderFilter =
  | "ALL"
  | "MALE"
  | "FEMALE"
  | "OTHER"
  | "PREFER_NOT_TO_SAY";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export default function UsersPageList() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<RoleFilter>("ALL");
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [gender, setGender] = useState<GenderFilter>("ALL");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [selectedUser, setSelectedUser] = useState<ProfileUser | null>(null);

  const filteredUsers = useMemo(() => {
    return dummyUsers.filter((user) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        !searchValue ||
        user.name.toLowerCase().includes(searchValue) ||
        user.username.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue) ||
        user.mobileNumber?.toLowerCase().includes(searchValue);

      const matchesRole = role === "ALL" || user.role === role;

      const matchesStatus =
        status === "ALL" ||
        (status === "ACTIVE" && user.isActive) ||
        (status === "INACTIVE" && !user.isActive);

      const matchesGender = gender === "ALL" || user.gender === gender;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesGender
      );
    });
  }, [search, role, status, gender]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeUsers = dummyUsers.filter((user) => user.isActive).length;
  const inactiveUsers = dummyUsers.length - activeUsers;
  const adminUsers = dummyUsers.filter(
    (user) => user.role === "ADMIN"
  ).length;

  const resetFilters = () => {
    setSearch("");
    setRole("ALL");
    setStatus("ALL");
    setGender("ALL");
    setPage(1);
  };

  const hasFilters =
    search !== "" ||
    role !== "ALL" ||
    status !== "ALL" ||
    gender !== "ALL";

  const changePage = (newPage: number) => {
    setPage(Math.max(1, Math.min(newPage, totalPages)));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0712] md:p-4 text-slate-900 dark:text-white sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Users Management
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-gray-400">
              Manage, monitor and view all registered users.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-purple-500/20 bg-purple-500/10 px-4 py-3">
            <Users size={20} className="text-purple-400" />
            <span className="text-sm font-medium">
              {dummyUsers.length} Total Users
            </span>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard
            title="Total Users"
            value={dummyUsers.length}
            icon={<Users size={20} />}
            color="purple"
          />
          <StatCard
            title="Active Users"
            value={activeUsers}
            icon={<UserRound size={20} />}
            color="green"
          />
          <StatCard
            title="Inactive Users"
            value={inactiveUsers}
            icon={<UserRound size={20} />}
            color="red"
          />
          <StatCard
            title="Administrators"
            value={adminUsers}
            icon={<Users size={20} />}
            color="blue"
          />
        </div>

        {/* Search and Filters */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#130D1C] p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={18} className="text-purple-400" />
            <h2 className="font-semibold">Search & Filters</h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-gray-500"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search name, email, username..."
                className="w-full rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-500 dark:text-gray-500 focus:border-purple-500"
              />
            </div>

            {/* Role */}
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value as RoleFilter);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 px-3 py-3 text-sm text-slate-700 dark:text-gray-300 outline-none focus:border-purple-500"
            >
              <option value="ALL">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="USER">User</option>
            </select>

            {/* Status */}
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as StatusFilter);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 px-3 py-3 text-sm text-slate-700 dark:text-gray-300 outline-none focus:border-purple-500"
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>

            {/* Gender */}
            <select
              value={gender}
              onChange={(e) => {
                setGender(e.target.value as GenderFilter);
                setPage(1);
              }}
              className="rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 px-3 py-3 text-sm text-slate-700 dark:text-gray-300 outline-none focus:border-purple-500"
            >
              <option value="ALL">All Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
              <option value="PREFER_NOT_TO_SAY">
                Prefer not to say
              </option>
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={resetFilters}
              className="mt-4 flex items-center gap-2 text-sm text-purple-400 transition hover:text-purple-300"
            >
              <X size={15} />
              Clear all filters
            </button>
          )}
        </div>

        {/* Users Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#130D1C]">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 dark:border-white/10 p-4 sm:flex-row sm:items-center sm:px-5">
            <div>
              <h2 className="font-semibold">All Users</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-gray-500">
                Showing {filteredUsers.length} matching users
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-400">
              <span>Rows per page:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 px-2 py-2 text-slate-900 dark:text-white outline-none"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-white/[0.03] text-xs uppercase tracking-wider text-slate-500 dark:text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">User</th>
                  <th className="px-5 py-4 font-medium">Contact</th>
                  <th className="px-5 py-4 font-medium">Role</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Joined</th>
                  <th className="px-5 py-4 text-right font-medium">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {paginatedUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-blue-50 dark:hover:bg-white/[0.025]"
                  >
                    <td className="px-5 py-4">
                      <UserIdentity user={user} />
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-slate-700 dark:text-gray-300">{user.email}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-gray-500">
                        {user.mobileNumber || "No mobile number"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <RoleBadge role={user.role} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge active={user.isActive} />
                    </td>

                    <td className="px-5 py-4 text-slate-600 dark:text-gray-400">
                      {new Date(user.createdAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedUser(user)}
                        title="View user details"
                        className="rounded-lg p-2 text-slate-600 dark:text-gray-400 transition hover:bg-purple-500/10 hover:text-purple-400"
                      >
                        <MoreVertical size={19} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 p-3 md:hidden">
            {paginatedUsers.map((user) => (
              <div
                key={user._id}
                className="rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-[#0B0712] dark:text-gray-300 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <UserIdentity user={user} />
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="rounded-lg p-2 text-slate-600 dark:text-gray-400 hover:bg-purple-500/10 hover:text-purple-400"
                    title="View user details"
                  >
                    <MoreVertical size={18} />
                  </button>
                </div>

                <div className="mt-4 space-y-2 border-t border-slate-200 dark:border-white/10 pt-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-gray-400">
                    <Mail size={15} />
                    <span className="break-all">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-gray-400">
                    <Phone size={15} />
                    <span>{user.mobileNumber || "No mobile number"}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <RoleBadge role={user.role} />
                  <StatusBadge active={user.isActive} />
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {paginatedUsers.length === 0 && (
            <div className="px-4 py-16 text-center">
              <Users size={35} className="mx-auto text-slate-500 dark:text-gray-600" />
              <h3 className="mt-4 font-semibold">No users found</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-gray-500">
                Try changing your search or filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 text-sm font-medium text-purple-400 hover:text-purple-300"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {filteredUsers.length > 0 && (
            <div className="flex flex-col gap-3 border-t border-slate-200 px-3 py-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs text-slate-500 dark:text-gray-500 sm:text-sm">
                Showing{" "}
                <span className="font-medium text-slate-900 dark:text-white">
                  {(currentPage - 1) * pageSize + 1}
                </span>
                {" - "}
                <span className="font-medium text-slate-900 dark:text-white">
                  {Math.min(currentPage * pageSize, filteredUsers.length)}
                </span>
                {" of "}
                <span className="font-medium text-slate-900 dark:text-white">
                  {filteredUsers.length}
                </span>
              </p>

              <div className="flex w-full flex-wrap items-center justify-center gap-1 sm:w-auto sm:justify-end">
                <button
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                  className="rounded-lg border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-gray-400 transition hover:bg-blue-50 dark:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex min-w-0 flex-wrap items-center justify-center gap-1">
                  {totalPages <= 5 ? (
                    Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                      <PageButton
                        key={pageNumber}
                        pageNumber={pageNumber}
                        currentPage={currentPage}
                        onClick={() => changePage(pageNumber)}
                      />
                    ))
                  ) : (
                    <>
                      <PageButton pageNumber={1} currentPage={currentPage} onClick={() => changePage(1)} />
                      {currentPage > 3 && <span className="px-1 text-slate-400 dark:text-gray-500">…</span>}
                      {Array.from(
                        { length: Math.min(3, totalPages - 2) },
                        (_, index) => {
                          const first = Math.max(2, Math.min(currentPage - 1, totalPages - 3));
                          return first + index;
                        }
                      ).map((pageNumber) => (
                        <PageButton
                          key={pageNumber}
                          pageNumber={pageNumber}
                          currentPage={currentPage}
                          onClick={() => changePage(pageNumber)}
                        />
                      ))}
                      {currentPage < totalPages - 2 && <span className="px-1 text-slate-400 dark:text-gray-500">…</span>}
                      <PageButton pageNumber={totalPages} currentPage={currentPage} onClick={() => changePage(totalPages)} />
                    </>
                  )}
                </div>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(currentPage + 1)}
                  className="rounded-lg border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-gray-400 transition hover:bg-blue-50 dark:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  );
}

/* ---------------- Reusable Components ---------------- */

function PageButton({
  pageNumber,
  currentPage,
  onClick,
}: {
  pageNumber: number;
  currentPage: number;
  onClick: () => void;
}) {
  const active = currentPage === pageNumber;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      aria-label={`Go to page ${pageNumber}`}
      className={`h-9 min-w-9 rounded-lg px-2.5 text-sm font-medium transition sm:px-3 ${
        active
          ? "bg-blue-600 text-white shadow-sm"
          : "text-slate-600 hover:bg-blue-50 hover:text-blue-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
      }`}
    >
      {pageNumber}
    </button>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "purple" | "green" | "red" | "blue";
}) {
  const colors = {
    purple: "bg-purple-500/10 text-purple-400",
    green: "bg-emerald-500/10 text-emerald-400",
    red: "bg-red-500/10 text-red-400",
    blue: "bg-blue-500/10 text-blue-400",
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#130D1C] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-600 dark:text-gray-400 sm:text-sm">{title}</p>
        <div className={`rounded-lg p-2 ${colors[color]}`}>
          {icon}
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold sm:text-3xl">{value}</p>
    </div>
  );
}

function UserIdentity({ user }: { user: ProfileUser }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <img
        src={user.avatarUrl}
        alt={user.name}
        className="h-10 w-10 shrink-0 rounded-full border border-slate-200 dark:border-white/10 bg-blue-100 dark:bg-[#241333] object-cover"
        onError={(e) => {
          e.currentTarget.src =
            "https://api.dicebear.com/9.x/initials/svg?seed=SupportUser";
        }}
      />
      <div className="min-w-0">
        <p className="truncate font-medium text-slate-900 dark:text-white">{user.name}</p>
        <p className="truncate text-xs text-slate-500 dark:text-gray-500">
          @{user.username}
        </p>
      </div>
    </div>
  );
}

function RoleBadge({ role }: { role: ProfileUser["role"] }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        role === "ADMIN"
          ? "bg-purple-500/10 text-purple-400"
          : "bg-blue-500/10 text-blue-400"
      }`}
    >
      {role}
    </span>
  );
}

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        active
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-red-500/10 text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-400" : "bg-red-400"
        }`}
      />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

function UserDetailsModal({
  user,
  onClose,
}: {
  user: ProfileUser;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#130D1C] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">User Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900"
            aria-label="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="h-20 w-20 rounded-full border-2 border-purple-500/30 object-cover"
          />
          <h3 className="mt-3 text-xl font-semibold">{user.name}</h3>
          <p className="text-sm text-slate-500 dark:text-gray-500">@{user.username}</p>
          <div className="mt-3 flex gap-2">
            <RoleBadge role={user.role} />
            <StatusBadge active={user.isActive} />
          </div>
        </div>

        <div className="mt-6 space-y-4 border-t border-slate-200 dark:border-white/10 pt-5 text-sm">
          <DetailRow label="Email" value={user.email} />
          <DetailRow
            label="Mobile"
            value={user.mobileNumber || "Not provided"}
          />
          <DetailRow label="Gender" value={user.gender.replaceAll("_", " ")} />
          <DetailRow label="Bio" value={user.bio || "No bio available"} />
          <DetailRow
            label="Joined"
            value={new Date(user.createdAt).toLocaleDateString("en-IN")}
          />
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-blue-400 cursor-pointer hover:scale-110 duration-200 transition-all hover:bg-blue-700 text-white dark:bg-purple-600 py-3 text-sm font-semibold  dark:text-white  hover:dark:bg-purple-500"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
      <span className="shrink-0 text-slate-500 dark:text-gray-500">{label}</span>
      <span className="break-words text-slate-700 dark:text-gray-200 sm:text-right">
        {value}
      </span>
    </div>
  );
}
