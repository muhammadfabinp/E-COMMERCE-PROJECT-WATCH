import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

function AdminProtectedRoute() {
  const isAdminLoggedIn = useSelector(
    (state) => state.adminAuth.isLoggedIn
  );

  return isAdminLoggedIn
    ? <Outlet />
    : <Navigate to="/login" replace />;
}

export default AdminProtectedRoute;