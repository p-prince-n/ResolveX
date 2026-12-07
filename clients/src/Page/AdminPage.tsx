import { useNavigate, useParams } from "react-router";
import UsersPageList from "../components/Admin/UserPageList";
import AdminTicketsPage from "../components/Admin/AdminTicketsPage";
import AdminDashboard from "../components/Admin/AdminDashboard";
import DashboardLayout from "../components/shared/layout/DashboardLayout";
import { useAppSelector } from "../redux/hooks/useAppSelector";
import { useAppDispatch } from "../redux/hooks/useAppDispatch";
import { logoutUser } from "../features/auth/authThunks";

const AdminPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user=useAppSelector((state)=> state.auth.user)
  const dispatch=useAppDispatch()
  return (
    <DashboardLayout
      role="ADMIN"
      user={{
        name: user!.name ,
        email: user!.email,
        image: user!.avatarUrl
      }}
     onLogout={() => {dispatch(logoutUser()); navigate("/login")}}
    >
      {id === "dashboard" && (
        <AdminDashboard
          onViewUsers={() => navigate("/admin/users")}
          onViewTickets={() => navigate("/admin/tickets")}
        />
      )}
      {id === "users" && <UsersPageList />}
      {id === "tickets" && <AdminTicketsPage />}
    </DashboardLayout>
  );
};

export default AdminPage;
