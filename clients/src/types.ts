import {
  LayoutDashboard,
  Users,
  Ticket,
  CircleHelp,
  UserRound,
} from "lucide-react";

type MenuItem = {
  name: string;
  path: string;
  icon: React.ElementType;
};

export const adminMenu: MenuItem[] = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    name: "Tickets",
    path: "/admin/tickets",
    icon: Ticket,
  },
    {
    name: "Profile",
    path: "/admin/profile",
    icon: UserRound,
  },
];

export const userMenu: MenuItem[] = [
  {
    name: "Dashboard",
    path: "/user/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Tickets",
    path: "/user/tickets",
    icon: Ticket,
  },
  {
    name: "Create Ticket",
    path: "/user/create-ticket",
    icon: CircleHelp,
  },
  {
    name: "Profile",
    path: "/user/profile",
    icon: UserRound,
  },
];

export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";


export interface ProfileUser {
  _id: string;
  name: string;
  username: string;
  email: string;
  mobileNumber?: string;
  gender: Gender;
  avatarUrl: string;
  bio: string;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}


