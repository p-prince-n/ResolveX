
import { useNavigate, useParams } from "react-router";

import ProfilePage from "../components/shared/Profile";
import CreateTicketForm from "../components/User/CreateTicketForm";
import MyTicketsPage from "../components/User/MyTicketsPage";
import UserDashboard from "../components/User/UserDashboard";
import DashboardLayout from "../components/shared/layout/DashboardLayout";

import { useAppSelector } from "../redux/hooks/useAppSelector";
import { useAppDispatch } from "../redux/hooks/useAppDispatch";

import {
  logoutUser,
  updateUser,
} from "../features/auth/authThunks";

import type { UpdateUserInput } from "../features/auth/authTypes";

const UserPage = () => {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const handleUpdate = async (
    data: UpdateUserInput
  ): Promise<void> => {
    await dispatch(updateUser(data)).unwrap();
  };

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#0B0712]">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Loading user profile...
        </p>
      </div>
    );
  }

  return (
    <DashboardLayout
      role={user.role}
      user={{
        name: user.name,
        email: user.email,
        image: user.avatarUrl,
      }}
      onLogout={handleLogout}
    >
      {id === "profile" && (
        <ProfilePage
          user={user}
          onUpdate={handleUpdate}
        />
      )}

      {id === "create-ticket" && <CreateTicketForm />}

      {id === "dashboard" && (
        <UserDashboard
          onCreateTicket={() => navigate("/user/create-ticket")}
          onViewAllTickets={() => navigate("/user/tickets")}
        />
      )}

      {id === "tickets" && (
        <MyTicketsPage
          onCreateTicket={() => navigate("/user/create-ticket")}
        />
      )}
    </DashboardLayout>
  );
};

export default UserPage;
