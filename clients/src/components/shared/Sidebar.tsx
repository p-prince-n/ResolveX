
import {
  LogOut,
  PanelLeftOpen,
  PanelRightOpen,
} from "lucide-react";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router";
import { adminMenu, userMenu } from "../../types";



type SidebarProps = {
  role: "ADMIN" | "USER";
  user: {
    name: string;
    email: string;
    image?: string;
  };
  onLogout?: () => void;
};

const Sidebar = ({ role, user, onLogout }: SidebarProps) => {
  const [panel, setPanel] = useState<boolean>(true);

  

  const menuItems = role === "ADMIN" ? adminMenu : userMenu;

  return (
    <motion.aside
      className="relative hidden md:flex h-screen flex-col border-r border-slate-200 bg-white py-5 shadow-sm"
      animate={{ width: panel ? 260 : 76 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
    >
      <div
        className={`flex items-center ${
          panel ? "justify-between px-5" : "justify-center"
        }`}
      >
        {panel && (
          <h1 className="text-2xl font-bold tracking-tight text-blue-700">
            ResolveX<span className="text-slate-400">.</span>
          </h1>
        )}

        <button
          onClick={() => setPanel((prev) => !prev)}
          className="rounded-xl p-2 text-slate-500 transition-all hover:bg-blue-50 hover:text-blue-600"
          aria-label="Toggle sidebar"
        >
          {panel ? (
            <PanelRightOpen size={21} />
          ) : (
            <PanelLeftOpen size={21} />
          )}
        </button>
      </div>

      {/* Divider */}
      <div className="mx-4 mt-6 h-px bg-slate-100" />

      {/* Navigation */}
      <nav className="mt-6 flex-1 space-y-2 overflow-y-auto px-3">
        {panel && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {role === "ADMIN" ? "Administration" : "Workspace"}
          </p>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={!panel ? item.name : undefined}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                } ${!panel ? "justify-center" : ""}`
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
                    {panel && (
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

      {/* User Profile */}
      <div className={`mx-3 border-t border-slate-100  shadow-2xl ${panel? "rounded-xl py-4": "rounded-full"} `}>
        <div
          className={`flex items-center ${
            panel ? "gap-3 px-2" : "justify-center"
          }`}
        >
          <img
            src={
              user.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user.name
              )}&background=DBEAFE&color=1D4ED8`
            }
            alt={user.name}
            className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
          />

          {panel && (
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold text-slate-800">
                {user.name}
              </h3>

              <p className="truncate text-xs text-slate-500">
                {user.email}
              </p>

              <span className="mt-1 inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                {role}
              </span>
            </div>
          )}

          {panel && (
            <button
              onClick={onLogout}
              title="Logout"
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={19} />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
