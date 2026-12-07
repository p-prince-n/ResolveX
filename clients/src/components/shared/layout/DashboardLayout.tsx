
import { useState, type ReactNode } from "react";

import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";
import { useAppSelector } from "../../../redux/hooks/useAppSelector";

type DashboardLayoutProps = {
  children: ReactNode;
  role: "ADMIN" | "USER";
  user: {
    name: string;
    email: string;
    image?: string;
  };
  onLogout?: () => void;
};

const DashboardLayout = ({
  children,
  role,
  user,
  onLogout,
}: DashboardLayoutProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme=useAppSelector((state)=>state.theme.theme)

  return (
    <div data-theme={theme}  className="flex h-dvh w-full overflow-hidden bg-slate-50 dark:bg-[#0B0712]">
      <Sidebar
        role={role}
        user={user}
        onLogout={onLogout}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

        <DashboardHeader
          role={role}
          user={user}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-3 sm:p-5 lg:p-7 dark:bg-[#0B0712]">
          {children}
        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;
