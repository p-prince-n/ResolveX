import { useNavigate, useParams } from "react-router";
import ProfilePage from "../components/User/Profile";
import CreateTicketForm from "../components/User/CreateTicketForm";
import MyTicketsPage from "../components/User/MyTicketsPage";
import UserDashboard from "../components/User/UserDashboard";
import DashboardLayout from "../components/shared/layout/DashboardLayout";
import { useAppSelector } from "../redux/hooks/useAppSelector";
import { useAppDispatch } from "../redux/hooks/useAppDispatch";
import { logoutUser } from "../features/auth/authThunks";

const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const handleUpdate = async (data) => {
    console.log("Updated profile:", data);
  };
  const user=useAppSelector((state)=> state.auth.user)
  const dispatch=useAppDispatch()
  return (
    <DashboardLayout
      role={user!.role}
      user={{
        name: user!.name,
        email: user!.email,
        image: user!.avatarUrl
      }}
      onLogout={() => {dispatch(logoutUser()); navigate("/login")}}
    >
      {id === "profile" && (
        <ProfilePage
         user={user!}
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
        <MyTicketsPage onCreateTicket={() => navigate("/user/create-ticket")} />
      )}
    </DashboardLayout>
  );
};

export default UserPage;
