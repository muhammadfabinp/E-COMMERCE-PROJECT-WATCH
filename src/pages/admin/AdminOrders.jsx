import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrders, updateOrder } from "../../services/orderService";
import { useState } from "react";

function AdminOrders() {
  const [selectedOrder, setSelectedOrder] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [selectedStatus, setSelectedStatus] = useState("All");
  const {data: orders,isLoading,  isError,} = useQuery({
    queryKey: ["adminOrders"],
    queryFn: getOrders,
  });
   
  const filteredOrders = (orders || []).filter((order) => {
  const matchesSearch =
    String(order.id).toLowerCase().includes(searchTerm.toLowerCase()) ||
    (order.deliveryAddress?.fullName || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesStatus =
    selectedStatus === "All" || order.status === selectedStatus;

  return matchesSearch && matchesStatus;
});


  const queryClient = useQueryClient();

const updateOrderMutation = useMutation({
  mutationFn: ({ id, status }) =>
    updateOrder(id, { status }),

  onSuccess: (updatedOrder) => {
    queryClient.invalidateQueries({
      queryKey: ["adminOrders"],
    });

    setSelectedOrder(updatedOrder);
  },
});

  if (isLoading) {
  return <p>Loading orders...</p>;
}

if (isError) {
  return <p>Failed to load orders!</p>;
}

  return (
    <div>
      <h1>Orders Management</h1>

      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">

    <div className="flex gap-4 mb-5">
  
  <input
    type="text"
    placeholder="Search Order ID or Customer..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  
  <select
    value={selectedStatus}
    onChange={(e) => setSelectedStatus(e.target.value)}
  >
    <option value="All">All Orders</option>
    <option value="placed">Placed</option>
    <option value="processing">Processing</option>
    <option value="shipped">Shipped</option>
    <option value="delivered">Delivered</option>
    <option value="cancelled">Cancelled</option>
  </select>
</div>


  <table className="w-full text-left text-sm">

    <thead className="bg-gray-100 text-gray-600">
      <tr>
        <th className="p-4">Order ID</th>
        <th className="p-4">Customer</th>
        <th className="p-4">Date</th>
        <th className="p-4">Total Amount</th>
        <th className="p-4">Status</th>
        <th className="p-4">Action</th>
      </tr>
    </thead>

    <tbody>
      {filteredOrders.length === 0 ? (
  <tr>
    <td colSpan="5">
      No matching orders found.
    </td>
  </tr>
) : (
  filteredOrders.map((order) => (
  <tr key={order.id} className="border-t">

    <td className="p-4">{order.id}</td>

    <td className="p-4">
      {order.deliveryAddress?.fullName || "N/A"}
    </td>

    <td className="p-4">
      {new Date(order.createdAt).toLocaleDateString()}
    </td>

    <td className="p-4">
      ₹{order.total}
    </td>

    <td className="p-4">
      {order.status}
    </td>

    <td className="p-4">
  <button
    onClick={() => setSelectedOrder(order)}
    className="bg-gray-900 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
  >
    View Details
  </button>
</td>

  </tr>
))
)}
    </tbody>

  </table>

    {selectedOrder && (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">

    <h2 className="text-xl font-bold">
      Order Details
    </h2>

    <p>
      <strong>Order ID:</strong> {selectedOrder.id}
    </p>

    <p>
      <strong>Customer:</strong>{" "}
      {selectedOrder.deliveryAddress?.fullName}
    </p>

    <p>
      <strong>Phone:</strong>{" "}
      {selectedOrder.deliveryAddress?.phone}
    </p>

    <p>
      <strong>Address:</strong>{" "}
      {selectedOrder.deliveryAddress?.street},
      {" "}{selectedOrder.deliveryAddress?.city},
      {" "}{selectedOrder.deliveryAddress?.state}
    </p>

    <p>
      <strong>Total:</strong> ₹{selectedOrder.total}
    </p>

<div>
  
  <label className="font-semibold">Order Status:</label>
<select
    value={selectedOrder.status}
    onChange={(e) =>
      updateOrderMutation.mutate({
        id: selectedOrder.id,
        status: e.target.value,
      })
    }
    disabled={updateOrderMutation.isPending}
    className="ml-3 border border-gray-300 p-2 rounded-lg"
  >
    <option value="placed">Placed</option>
    <option value="processing">Processing</option>
    <option value="shipped">Shipped</option>
    <option value="delivered">Delivered</option>
    <option value="cancelled">Cancelled</option>
  </select>

  {updateOrderMutation.isPending && (
    <p className="text-sm text-gray-500 mt-2">
      Updating status...
    </p>
  )}
</div>

    <h3 className="font-semibold">Ordered Products</h3>

    {selectedOrder.items.map((item, index) => (
      <div key={index} className="border-t py-3">
        <p>Product ID: {item.productId}</p>
        <p>Quantity: {item.quantity}</p>
        <p>Price: ₹{item.price}</p>
      </div>
    ))}

    <button
      onClick={() => setSelectedOrder(null)}
      className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg"
    >
      Close Details
    </button>

  </div>
)}
</div>
    </div>
  );
}

export default AdminOrders;