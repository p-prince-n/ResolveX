import { useNavigate, useParams } from "react-router";
import Sidebar from "../components/shared/Sidebar";
import ProfilePage from "../components/User/Profile";
import CreateTicketForm from "../components/User/CreateTicketForm";
import MyTicketsPage from "../components/User/MyTicketsPage";
import UserDashboard from "../components/User/UserDashboard";

const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const handleUpdate = async (data) => {
    console.log("Updated profile:", data);
  };
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar
        role="USER"
        user={{
          name: "John Doe",
          email: "john@example.com",
        }}
        onLogout={() => console.log("User logout")}
      />

      <main className="min-w-0 flex-1 overflow-y-auto p-8">
        {id === "profile" && (
          <ProfilePage
            user={{
              _id: "674a92b8c3f21d005e8a1234",

              name: "Prince Prajapati",
              username: "prince_prajapati",
              email: "prince@example.com",

              mobileNumber: "+919876543210",
              gender: "MALE",

              avatarUrl:
                "https://api.dicebear.com/9.x/avataaars/svg?seed=Prince",

              bio: "Full Stack Developer passionate about building modern web applications using React, Node.js, TypeScript and MongoDB.",

              role: "USER",
              isActive: true,

              createdAt: "2026-10-15T10:30:00.000Z",
            }}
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
      </main>
    </div>
  );
};

export default UserPage;
