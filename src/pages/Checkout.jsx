import { useSelector } from "react-redux";
import { useState,useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../services/userService";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { getProducts } from "../services/productService";
import { useOrders } from "../hooks/useOrders";
import { updateProductStock } from "../services/productService";

import "../styles/Checkout.css";

function Checkout() {
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const { orderMutation } = useOrders();
  const {cartQuery, removeCartMutation } = useCart();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user", user?.id],
    queryFn: () => getUserById(user.id),
    enabled: !!user?.id,
  });



const { data: products } = useQuery({
  queryKey: ["products"],
  queryFn: getProducts,
});

const { data: cart, isPending: cartLoading } = cartQuery;
  useEffect(() => {
  if (data?.addresses?.length > 0) {
    const primaryAddress = data.addresses.find(
      (address) => address.isPrimary
    );

    setSelectedAddressId(
      primaryAddress?.id || data.addresses[0].id
    );
  }
}, [data]);

    if (isLoading || cartLoading || !products) {
  return <h2>Loading...</h2>;
}

  if (isError) return <h2>Something went wrong!</h2>;

const cartItems = cart.map((item) => {
  const product = products.find(
    (product) => product.id === item.productId
  );

  return {
    ...item,
    product,
  };
}).filter((item) => item.product);

const total = cartItems.reduce(
  (sum, item) => sum + item.product.price * item.quantity,
  0
);

const orderData = {
  userId: user.id,
  items: cartItems.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    price: item.product.price,
  })),
  total: total,
  deliveryAddress: data.addresses.find(
    (address) => address.id === selectedAddressId
  ),
  createdAt: new Date().toISOString(),
  status: "processing",
};

const handlePlaceOrder = async () => {
  if (
    orderMutation.isPending ||
    cart.length === 0 ||
    !selectedAddressId
  ) return;

  try {
    

  await orderMutation.mutateAsync(orderData);

    
    await Promise.all(
      cartItems.map((item) =>
        updateProductStock(
          item.product.id,
          item.product.stock - item.quantity
        )
      )
    );

    
    await Promise.all(
      cart.map((item) =>
        removeCartMutation.mutateAsync(item.id)
      )
    );

    
    navigate("/orders");

  } catch (error) {
    console.error("Order placement failed:", error);
  }
};


  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

     <div className="checkout-address">
  <h2>Delivery Address</h2>

  {data.addresses?.length > 0 ? (
    data.addresses.map((address) => (
      <div className="checkout-address-card" key={address.id}>
        <label>
          <input
            type="radio"
            name="deliveryAddress"
            value={address.id}
            checked={selectedAddressId === address.id}
            onChange={() => setSelectedAddressId(address.id)}
          />

          <strong>{address.fullName}</strong>

          {address.isPrimary && <span> Primary</span>}

          <p>{address.phone}</p>
          <p>{address.street}</p>
          <p>{address.city}, {address.state}</p>
          <p>{address.pincode}</p>
        </label>
      </div>
    ))
  ) : (
    <p>No saved addresses found.</p>
  )}
</div>

     <div className="checkout-summary">
  <h2>Order Summary</h2>

  {cartItems.length === 0 ? (
    <p>Your cart is empty</p>
  ) : (
    cartItems.map((item) => (
      <div className="checkout-item" key={item.id}>
        <img src={item.product.image} alt={item.product.name} />

        <div>
          <h3>{item.product.name}</h3>
          <p>Price: ₹{item.product.price.toLocaleString("en-IN")}</p>
          <p>Quantity: {item.quantity}</p>
          <p>
            Subtotal: ₹
            {(item.product.price * item.quantity).toLocaleString("en-IN")}
          </p>
        </div>
      </div>
    ))
  )}

  <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
</div>

 <button
  className="checkout-cancel-btn"
  onClick={() => navigate("/cart")}
>
  Cancel Checkout
</button>


      <button
  className="place-order-button"
  onClick={handlePlaceOrder}
  disabled={
    orderMutation.isPending ||
    removeCartMutation.isPending ||
    cartItems.length === 0 ||
    !selectedAddressId
  }
>
  {orderMutation.isPending ? "Placing Order..." : "Place Order"}
</button>
    </div>
  );
}

export default Checkout;