
import {
  LogOut,
  PanelLeftOpen,
  PanelRightOpen,
  X,
} from "lucide-react";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router";
import { adminMenu, userMenu } from '../../../types';

type SidebarProps = {
  role: "ADMIN" | "USER";
  user: {
    name: string;
    email: string;
    image?: string;
  };
  onLogout?: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
};

type SidebarContentProps = {
  role: "ADMIN" | "USER";
  user: SidebarProps["user"];
  onLogout?: () => void;
  collapsed: boolean;
  onToggle?: () => void;
  onMobileClose?: () => void;
  isMobile?: boolean;
};

const SidebarContent = ({
  role,
  user,
  onLogout,
  collapsed,
  onToggle,
  onMobileClose,
  isMobile = false,
}: SidebarContentProps) => {
  const menuItems = role === "ADMIN" ? adminMenu : userMenu;

  const avatar =
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.name
    )}&background=DBEAFE&color=1D4ED8`;

  return (
    <div className="flex h-full flex-col bg-white text-slate-800 dark:bg-[#0B0712] dark:text-slate-200">

      {/* Sidebar Header */}
      <div
        className={`flex h-[76px] shrink-0 items-center ${
          collapsed ? "justify-center" : "justify-between px-5"
        }`}
      >
        {!collapsed && (
          <h1 className="text-2xl font-bold tracking-tight text-blue-700 dark:text-blue-400">
            ResolveX<span className="text-slate-400">.</span>
          </h1>
        )}

        {isMobile ? (
          <button
            onClick={onMobileClose}
            aria-label="Close sidebar"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
          >
            <X size={21} />
          </button>
        ) : (
          <button
            onClick={onToggle}
            aria-label="Toggle sidebar"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-blue-400"
          >
            {collapsed ? (
              <PanelLeftOpen size={21} />
            ) : (
              <PanelRightOpen size={21} />
            )}
          </button>
        )}
      </div>

      <div className="mx-4 h-px shrink-0 bg-slate-100 dark:bg-white/10" />

      {/* Navigation */}
      <nav className="mt-6 flex-1 space-y-2 overflow-x-hidden overflow-y-auto px-3">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {role === "ADMIN" ? "Administration" : "Workspace"}
          </p>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={collapsed ? item.name : undefined}
              onClick={isMobile ? onMobileClose : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-blue-400"
                } ${collapsed ? "justify-center" : ""}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={21}
                    strokeWidth={isActive ? 2.4 : 1.9}
                    className="shrink-0"
                  />

                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        className="whitespace-nowrap text-sm"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Profile */}
      <div className="mx-3 mb-3 shrink-0 rounded-xl border-t border-slate-100 bg-slate-50/70 py-4 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3 px-2"
          }`}
        >
          <img
            src={avatar}
            alt={user.name}
            className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover dark:border-white/10"
          />

          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {user.name}
                </h3>

                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {user.email}
                </p>

                <span className="mt-1 inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                  {role}
                </span>
              </div>

              <button
                onClick={onLogout}
                title="Logout"
                aria-label="Logout"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              >
                <LogOut size={19} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Sidebar = ({
  role,
  user,
  onLogout,
  mobileOpen,
  onMobileClose,
}: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        className="relative hidden h-screen shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm md:flex dark:border-white/10 dark:bg-[#0B0712]"
        animate={{ width: collapsed ? 76 : 260 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 28,
        }}
      >
        <SidebarContent
          role={role}
          user={user}
          onLogout={onLogout}
          collapsed={collapsed}
          onToggle={() => setCollapsed((prev) => !prev)}
        />
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[280px] max-w-[85vw] flex-col border-r border-slate-200 shadow-2xl md:hidden dark:border-white/10 dark:bg-[#0B0712]"
            >
              <SidebarContent
                role={role}
                user={user}
                onLogout={onLogout}
                collapsed={false}
                onMobileClose={onMobileClose}
                isMobile
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
