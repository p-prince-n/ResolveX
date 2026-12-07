import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/shared/Sidebar";
import UsersPageList from "../components/Admin/UserPageList";
import AdminTicketsPage from "../components/Admin/AdminTicketsPage";
import AdminDashboard from "../components/Admin/AdminDashboard";

const AdminPage = () => {
  const {id}=useParams<{id:string}>()
  const navigate=useNavigate()
  const handleLogout = () => {
    console.log("Admin logout");
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar
        role="ADMIN"
        user={{
          name: "Prince Prajapati",
          email: "admin@resolvex.com",
          image: "",
        }}
        onLogout={handleLogout}
      />

      <main className="min-w-0 flex-1 overflow-y-auto p-2 md:p-8">
        {id==="dashboard" && <AdminDashboard onViewUsers={()=>navigate("/admin/users")} onViewTickets={()=> navigate("/admin/tickets")} />}
        {id==="users" && <UsersPageList/>}
        {id==="tickets" && <AdminTicketsPage/>}
      </main>
    </div>
  );
};

export default AdminPage;