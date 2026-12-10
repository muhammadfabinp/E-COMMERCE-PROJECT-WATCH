
import Products from "../pages/Products";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Orders from "../pages/Orders";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import ProtectUser from "./ProtectUser";
import Profile from "../pages/Profile";
import Checkout from "../pages/Checkout";
import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminOrders from "../pages/admin/AdminOrders";

function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<h1>404 NOT FOUND</h1>}/>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

     <Route element={<ProtectUser/>}>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      </Route>

<Route element={<AdminProtectedRoute />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route path="dashboard" element={<AdminDashboard />}/>
    <Route path="products" element={<AdminProducts/>}/>
    <Route path="users" element={<AdminUsers/>}/>
    <Route path="orders" element={<AdminOrders/>}/>
   </Route>
</Route>
    </Routes>
  );
}

export default AppRoutes;
