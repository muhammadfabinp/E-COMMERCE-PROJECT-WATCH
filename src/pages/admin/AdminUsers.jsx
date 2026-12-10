import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, UpdateUser } from "../../services/userService";
import { getOrders } from "../../services/orderService";
import { useState } from "react";

function AdminUsers() {
const [searchTerm, setSearchTerm] = useState("");
const [selectedStatus, setSelectedStatus] = useState("All");


  const queryClient = useQueryClient();

  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["adminUsers"],
    queryFn: getUsers,
  });

const [selectedUser, setSelectedUser] = useState(null);

const { data: orders = [] } = useQuery({
  queryKey: ["adminOrders"],
  queryFn: getOrders,
});

const filteredUsers = (users || []).filter((user) => {
  const matchesSearch =
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesStatus =
    selectedStatus === "All" ||
    (selectedStatus === "Blocked" && user.isBlocked) ||
    (selectedStatus === "Active" && !user.isBlocked);

  return matchesSearch && matchesStatus;
});

const userOrders = selectedUser
  ? orders.filter(
      (order) => order.userId === selectedUser.id
    )
  : [];




const blockUserMutation = useMutation({
  mutationFn: ({ id, isBlocked }) =>
    UpdateUser(id, { isBlocked }),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["adminUsers"],
    });
  },
});

  if (isLoading) {
  return <p>Loading users...</p>;
}

if (isError) {
  return <p>Failed to load users!</p>;
}

  return (
    <div>
      <h1>Users Management</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
<div className="flex flex-col sm:flex-row gap-4 mb-6">
 
  <input
    className="w-full px-4 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
    type="text"
    placeholder="Search by name or email..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

 
  <select
   className="w-full sm:w-48 px-4 py-2.5 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-amber-500"
    value={selectedStatus}
    onChange={(e) => setSelectedStatus(e.target.value)}
  >
    <option value="All">All Users</option>
    <option value="Active">Active Users</option>
    <option value="Blocked">Blocked Users</option>
  </select>
</div>

  <table className="w-full text-left text-sm">

   <thead className="bg-slate-100 text-slate-600">
      <tr>
        <th className="p-4">Name</th>
        <th className="p-4">Email</th>
        <th className="p-4">Phone</th>
        <th className="p-4">Status</th>
        <th className="p-4">Action</th>
      </tr>
    </thead>

    <tbody>
      {filteredUsers.length === 0 ? (
  <tr>
    <td colSpan="5">
      No matching users found.
    </td>
  </tr>
) : (filteredUsers.map((user) => (
        <tr
  key={user.id}
  className="border-t border-slate-100 hover:bg-slate-50 transition"
>

          <td className="p-4 font-semibold">{user.name}</td>
          <td className="p-4 font-semibold">{user.email}</td>
          <td className="p-4 font-semibold">{user.phone || "N/A"}</td>
         <td className="p-4">
  <span
    className={`px-3 py-1 rounded-full text-xs font-semibold ${
      user.isBlocked
        ? "bg-red-100 text-red-700"
        : "bg-green-100 text-green-700"
    }`}
  >
    {user.isBlocked ? "Blocked" : "Active"}
  </span>
</td>
          <td className="p-4 font-semibold">
<button
  onClick={() => setSelectedUser(user)}
  className="px-4 py-2 mr-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
>
  View Details
</button> 
            <button
  onClick={() =>
    blockUserMutation.mutate({
      id: user.id,
      isBlocked: !user.isBlocked,
    })
  }
  className={`px-4 py-2 rounded-lg text-white ${
    user.isBlocked
      ? "bg-green-600 hover:bg-green-700"
      : "bg-red-600 hover:bg-red-700"
  }`}
>
  {user.isBlocked ? "Unblock" : "Block"}
</button>
          </td>

        </tr>
      ))
    )}
    </tbody>

  </table>
{selectedUser && (
  <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-bold">User Details</h2>

      <button
        onClick={() => setSelectedUser(null)}
        className="px-4 py-2 bg-gray-200 rounded-lg"
      >
        Close
      </button>
    </div>

    <h3 className="font-semibold mb-3">Personal Information</h3>

    <p>Name: {selectedUser.name}</p>
    <p>Email: {selectedUser.email}</p>
    <p>Phone: {selectedUser.phone || "N/A"}</p>
    <p>Status: {selectedUser.isBlocked ? "Blocked" : "Active"}</p>

    <hr className="my-6" />

    <h3 className="font-semibold mb-3">Purchase History</h3>

    {userOrders.length === 0 ? (
      <p className="text-gray-500">No purchases yet.</p>
    ) : (
      userOrders.map((order) => (
        <div key={order.id} className="border rounded-lg p-4 mb-4">
          <p>Order ID: {order.id}</p>
          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.total}</p>

          <div className="mt-3">
            <h4 className="font-medium">Purchased Products:</h4>

            {order.items.map((item, index) => (
              <div key={index} className="mt-2">
                <p>Product ID: {item.productId}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ₹{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      ))
    )}
  </div>
)}

</div>
    </div>
  );
}

export default AdminUsers;