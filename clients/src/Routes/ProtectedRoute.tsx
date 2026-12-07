
import { Navigate, Outlet, useLocation } from "react-router";
import { useAppSelector } from "../redux/hooks/useAppSelector";

interface ProtectedRouteProps {
    allowedRole?: "USER" | "ADMIN";
}

const FullPageLoader = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white dark:bg-[#10051C]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />
        </div>
    );
};

const ProtectedRoute = ({ allowedRole }: ProtectedRouteProps) => {
    const { user, isAuthenticated, isInitialized } = useAppSelector(
        (state) => state.auth
    );

    const location = useLocation();
    if (!isInitialized) {
        return <FullPageLoader />;
    }
    if (!isAuthenticated || !user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }
    if (allowedRole && user.role !== allowedRole) {
        return (
            <Navigate
                to={user.role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard"}
                replace
            />
        );
    }

    return <Outlet />;
};

export default ProtectedRoute;
