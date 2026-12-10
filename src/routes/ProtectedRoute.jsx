import { useSelector, useDispatch } from "react-redux";
import { Navigate, Outlet, useNavigate } from "react-router-dom";

function ProtectedRoute() {
  const isLoggedIn = useSelector(
    (state) => state.auth.isLoggedIn
  );

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
