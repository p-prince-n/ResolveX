
import { useEffect, useState } from "react";

import {
  Menu,
  Moon,
  Sun,
  Clock,
  CalendarDays,
} from "lucide-react";

import { useAppDispatch } from "../../../redux/hooks/useAppDispatch";
import { useAppSelector } from "../../../redux/hooks/useAppSelector";
import { toggleTheme } from "../../../redux/slices/themeSlice";

type DashboardHeaderProps = {
  role: "ADMIN" | "USER";
  user: {
    name: string;
    email: string;
    image?: string;
  };
  onMenuClick: () => void;
};

const DashboardHeader = ({
  role,
  user,
  onMenuClick,
}: DashboardHeaderProps) => {
  const dispatch = useAppDispatch();

  const theme = useAppSelector((state) => state.theme.theme);

  const [currentTime, setCurrentTime] = useState(() => new Date());

  // Update time every second
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Apply theme to HTML
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }, [theme]);

  // Date: 07 Dec 2026
  const formattedDate = currentTime.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // Time: 14:25:30
  const formattedTime = currentTime.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const avatar =
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.name
    )}&background=DBEAFE&color=1D4ED8`;

  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] w-full shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-3 py-3 backdrop-blur-xl sm:px-5 lg:px-8 dark:border-white/10 dark:bg-[#0B0712]/95">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile Hamburger */}
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 md:hidden dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
        >
          <Menu size={21} />
        </button>

        {/* Heading */}
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-slate-800 sm:text-lg dark:text-white">
            {role === "ADMIN" ? "Admin Dashboard" : "My Workspace"}
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block dark:text-slate-400">
            Welcome back, {user.name}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Date & Time */}
        <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex dark:border-white/10 dark:bg-white/[0.04]">

          {/* Date */}
          <div className="flex items-center gap-2">
            <CalendarDays
              size={16}
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />

            <span className="whitespace-nowrap text-xs font-semibold text-slate-700 dark:text-slate-200">
              {formattedDate}
            </span>
          </div>

          <div className="h-5 w-px bg-slate-200 dark:bg-white/10" />

          {/* Time */}
          <div className="flex items-center gap-2">
            <Clock
              size={16}
              className="shrink-0 text-blue-600 dark:text-blue-400"
            />

            <span className="min-w-[65px] whitespace-nowrap font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              {formattedTime}
            </span>
          </div>
        </div>

        {/* Mobile Time */}
        <div className="flex flex-col items-end sm:hidden">
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            {formattedDate}
          </span>

          <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {formattedTime}
          </span>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          title={
            theme === "dark"
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
          aria-label="Toggle theme"
          className="shrink-0 rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-yellow-400 dark:hover:bg-white/10"
        >
          {theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        {/* User Profile */}
        <div className="flex min-w-0 items-center gap-2 border-l border-slate-200 pl-2 dark:border-white/10 sm:gap-3 sm:pl-3 lg:pl-4">

          <img
            src={avatar}
            alt={user.name}
            className="h-9 w-9 shrink-0 rounded-full border border-blue-100 object-cover sm:h-10 sm:w-10 dark:border-blue-400/30"
          />

          <div className="hidden min-w-0 md:block">
            <p className="max-w-[130px] truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {user.name}
            </p>

            <p className="max-w-[150px] truncate text-xs text-slate-500 dark:text-slate-400">
              {user.email}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
