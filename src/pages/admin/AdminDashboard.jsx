import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../../services/productService";
import { getUsers } from "../../services/userService";
import { getOrders } from "../../services/orderService";


function AdminDashboard() {
const { data: products = [] } = useQuery({
  queryKey: ["adminProducts"],
  queryFn: getProducts,
});

const { data: users = [] } = useQuery({
  queryKey: ["adminUsers"],
  queryFn: getUsers,
});

const { data: orders = [] } = useQuery({
  queryKey: ["adminOrders"],
  queryFn: getOrders,
});

const totalProducts = products.length;
const totalUsers = users.length;
const totalOrders = orders.length;

const totalRevenue = orders.reduce((total, order) => {
  if (order.status === "cancelled") {
    return total;
  }

  return total + Number(order.total || 0);
}, 0);

const lowStockProducts = products.filter(
  (product) => Number(product.stock) > 0 && Number(product.stock) <= 10
);

const outOfStockProducts = products.filter(
  (product) => Number(product.stock) === 0
);

const recentOrders = [...orders]
  .sort(
    (a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
  )
  .slice(0, 5);
  return (
  <div className="space-y-6">
  <div className="mb-8">
  <h1 className="text-3xl font-bold text-slate-800">
    Dashboard Overview
  </h1>
  <p className="text-slate-500 mt-2">
    Welcome back! Here's what's happening with your store.
  </p>
</div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
     <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
       <h2 className="text-sm font-medium text-slate-500">Total Products</h2>
        <p className="text-3xl font-bold mt-3 text-slate-800">{totalProducts}</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
       <h2 className="text-sm font-medium text-slate-500">Total Users</h2>
       <p className="text-3xl font-bold mt-3 text-slate-800">{totalUsers}</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
       <h2 className="text-sm font-medium text-slate-500">Total Orders</h2>
        <p className="text-3xl font-bold mt-3 text-slate-800">{totalOrders}</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
       <h2 className="text-sm font-medium text-slate-500">Total Revenue</h2>
        <p className="text-3xl font-bold mt-3 text-slate-800">
          ₹{totalRevenue.toLocaleString("en-IN")}
        </p>
      </div>
    </div>
<div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">
 <h2 className="text-lg font-bold text-slate-800 mb-5">
  Recent Orders
</h2>

<div className="overflow-x-auto">
<table className="w-full text-left text-sm">
<thead className="bg-slate-50 text-slate-600">
        <tr>
          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Order ID</th>
          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Customer</th>
          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Date</th>
          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Total</th>
          <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Status</th>
        </tr>
</thead>

 <tbody>
        {recentOrders.length === 0 ? (
          <tr>
            <td colSpan="5" className="p-4 text-center">
              No orders found.
            </td>
          </tr>
        ) : (
          recentOrders.map((order) => (
<tr
  key={order.id}
  className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
>
              <td className="px-4 py-4 text-sm text-slate-600 whitespace-nowrap">{order.id}</td>
              <td className="px-4 py-4 text-sm text-slate-600 whitespace-nowrap">
                {order.deliveryAddress?.fullName || "N/A"}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600 whitespace-nowrap">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-4 text-sm text-slate-600 whitespace-nowrap">
                ₹{order.total}
              </td>
<td className="px-4 py-4 whitespace-nowrap">
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
      order.status === "delivered"
        ? "bg-green-100 text-green-700"
        : order.status === "cancelled"
        ? "bg-red-100 text-red-700"
        : order.status === "shipped"
        ? "bg-blue-100 text-blue-700"
        : "bg-amber-100 text-amber-700"
    }`}
  >
    {order.status}
  </span>
</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>


  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mt-8">
 <h2 className="text-lg font-bold text-slate-800 mb-5">
  Stock Alerts
</h2>

  {outOfStockProducts.length > 0 && (
    <div className="mb-4">
      <h3 className="font-semibold text-red-700 mb-3">
        Out of Stock
      </h3>

      {outOfStockProducts.map((product) => (
       <p
  key={product.id}
  className="px-4 py-3 mb-2 rounded-lg bg-red-50 border border-red-100 text-sm text-red-700"
>
          {product.name} - Out of Stock
        </p>
      ))}
    </div>
  )}

  <h3 className="font-semibold text-amber-700 mb-3">
    Low Stock
  </h3>

  {lowStockProducts.length === 0 ? (
    <p className="text-sm text-slate-500 py-3">
  No low-stock products.
</p>
  ) : (
    lowStockProducts.map((product) => (
     <p
  key={product.id}
  className="px-4 py-3 mb-2 rounded-lg bg-amber-50 border border-amber-100 text-sm text-amber-700"
>
        {product.name} - Only {product.stock} left
      </p>
    ))
  )}
</div>

  </div>
);
}

export default AdminDashboard;