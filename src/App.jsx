import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar"
import { useLocation,useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import './App.css'

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getUserById } from "./services/userService";
import { logout } from "./redux/authSlice";

function App() {
const user = useSelector((state) => state.auth.user);

const dispatch = useDispatch();
const navigate = useNavigate();


const { data: latestUser } = useQuery({
  queryKey: ["loggedInUser", user?.id],
  queryFn: () => getUserById(user.id),
  enabled: !!user?.id,
  refetchInterval: 3000,
});

useEffect(() => {
  if (latestUser?.isBlocked === true) {
    dispatch(logout());
    navigate("/login", { replace: true });
  }
});
  
  const location = useLocation()
 
  const isadmin=location.pathname.startsWith("/admin");
  return (
    <>
   {!isadmin && <Navbar/>}
   <AppRoutes />
   </>
  )
}

export default App
