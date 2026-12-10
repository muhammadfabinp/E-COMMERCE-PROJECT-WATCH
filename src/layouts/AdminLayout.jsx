import { NavLink,Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminLogout } from "../redux/adminAuthSlice";


function AdminLayout() {
const dispatch = useDispatch();
const navigate = useNavigate();

const handleAdminLogout = () => {
  dispatch(adminLogout());
  navigate("/login", { replace: true });
};
  return (
    <div className="min-h-screen flex bg-slate-100">
      
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-6 flex flex-col shadow-xl">
<h1 className="text-2xl font-bold tracking-wider mb-10">
  KAIROS<span className="text-amber-400">.</span>
  <p className="text-xs font-normal tracking-widest text-slate-400 mt-2">
    ADMIN PANEL
  </p>
</h1>

<nav className="flex flex-col gap-2 flex-1">
  <NavLink to="/admin/dashboard" className={({ isActive }) =>
  `p-3 rounded-lg transition-all duration-200 ${
    isActive
      ? "bg-amber-500 text-slate-950 font-semibold shadow-md"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`
}>
    Dashboard
  </NavLink>

  <NavLink to="/admin/products"className={({ isActive }) =>
  `p-3 rounded-lg transition-all duration-200 ${
    isActive
      ? "bg-amber-500 text-slate-950 font-semibold shadow-md"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`
}>
    Products
  </NavLink>

  <NavLink to="/admin/users" className="p-3 rounded hover:bg-gray-700">
    Users
  </NavLink>

  <NavLink to="/admin/orders" className={({ isActive }) =>
  `p-3 rounded-lg transition-all duration-200 ${
    isActive
      ? "bg-amber-500 text-slate-950 font-semibold shadow-md"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`
}>
    Orders
  </NavLink>
</nav>
<button
  onClick={handleAdminLogout}
  className="w-full mt-auto p-3 rounded-lg bg-red-500/10 text-red-400 font-medium border border-red-500/20 hover:bg-red-500 hover:text-white transition-all duration-200"
>
  Logout
</button>
      </aside>

      
      <main className="flex-1">
<header className="bg-white px-8 py-5 shadow-sm border-b border-slate-200">
  <h2 className="text-xl font-bold text-slate-800">
    Admin Dashboard
  </h2>

  <p className="text-sm text-slate-500 mt-1">
    Manage your KAIROS store
  </p>
</header>

        <section className="p-8">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default AdminLayout;