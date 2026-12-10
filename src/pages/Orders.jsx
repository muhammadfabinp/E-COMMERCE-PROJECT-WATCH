import { useOrders } from "../hooks/useOrders";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import "../styles/Orders.css";

function Orders() {
const { ordersQuery } = useOrders();
const { data: orders, isPending, isError } = ordersQuery;

const { data: products } = useQuery({
  queryKey: ["products"],
  queryFn: getProducts,
});


if (isPending) return <h2>Loading orders...</h2>;
if (isError) return <h2>Something went wrong!</h2>;
 
return (
  <div className="orders-page">
    <div className="orders-header">
<p className="orders-subtitle">KAIROS EXPERIENCE</p>
<h1>My Orders</h1>
    <p>Your purchases and moments of elegance.</p>
</div>

    {orders.length === 0 ? (
      <h2 className="orders-empty">No orders found</h2>
    ) : (
<div className="orders-list">
        {orders.map((order) => (
          <div className="order-card" key={order.id}>
  <div className="order-header">
  <div>
  <p className="order-label">ORDER ID</p>
  <h2>#{order.id}</h2>
              </div>

  <div className="order-status">
  {order.status}
              </div>
            </div>

  <div className="order-details">
  <p>
<span>Order Date</span>
  {new Date(order.createdAt).toLocaleString()}
              </p>

  <p>
         <span>Total Amount</span>
  ₹{order.total.toLocaleString("en-IN")}
  </p>
            </div>

<div className="order-delivery-address">
  <h3>Delivery Address</h3>

  {order.deliveryAddress ? (
    <div>
      <h4>{order.deliveryAddress.fullName}</h4>
      <p>{order.deliveryAddress.phone}</p>
      <p>{order.deliveryAddress.street}</p>
      <p>
        {order.deliveryAddress.city}, {order.deliveryAddress.state}
      </p>
      <p>{order.deliveryAddress.pincode}</p>
    </div>
  ) : (
    <p>Delivery address not available</p>
  )}
</div>
  <div className="order-products">
  <h3>Order Items</h3>

     {order.items.map((item) => {
  const product = products?.find(
  (product) => product.id === item.productId
  );

  if (!product) return null;

  return (
  <div className="order-product" key={item.productId}>
  <div className="order-product-image">
  <img src={product.image} alt={product.name} />
  </div>

    <div className="order-product-info">
  <h4>{product.name}</h4>
    <p>Price: ₹{item.price.toLocaleString("en-IN")}</p>
    <p>Quantity: {item.quantity}</p>
  </div>
  </div>
                );
              })}
      </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
;
}

export default Orders;