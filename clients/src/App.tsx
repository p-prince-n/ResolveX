
import { useEffect } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import AdminPage from "./Page/AdminPage";
import UserPage from "./Page/UserPage";
import LoginPage from "./Page/LoginPage";
import SignUpPage from "./Page/SignUpPage";


import { getCurrentUser } from "./features/auth/authThunks";
import PublicRoute from "./Routes/PublicRoute";
import ProtectedRoute from "./Routes/ProtectedRoute";
import { useAppDispatch } from "./redux/hooks/useAppDispatch";

const router = createBrowserRouter([
  // Public routes
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignUpPage />,
      },
    ],
  },

  // USER routes
  {
    path: "/user",
    element: <ProtectedRoute allowedRole="USER" />,
    children: [
      {
        index: true,
        element: <Navigate to="/user/dashboard" replace />,
      },
      // {
      //   path: "dashboard",
      //   element: <UserPage />,
      // },
      {
        path: ":id",
        element: <UserPage />,
      },
    ],
  },

  // ADMIN routes
  {
    path: "/admin",
    element: <ProtectedRoute allowedRole="ADMIN" />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      // {
      //   path: "dashboard",
      //   element: <AdminPage />,
      // },
      {
        path: ":id",
        element: <AdminPage />,
      },
    ],
  },
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  return <RouterProvider router={router} />;
};

export default App;
