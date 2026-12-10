import { useCart } from "../hooks/useCart";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

function Cart() {
  const { cartQuery, removeCartMutation, updateCartMutation } = useCart();
  const { data: products, isPending, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const { data: cart, isPending: cartLoading, isError: cartError } = cartQuery;
  const navigate = useNavigate();
  if (isPending || cartLoading) return <h2>Loading cart...</h2>;

  if (isError || cartError) return <h2>Something went wrong!</h2>;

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




 
return (
  <div className="cart-page">

    <h1 className="cart-title">My Cart</h1>
 {cartItems.length === 0 ? (
      <h2 className="cart-empty">Your cart is empty</h2>
    ) : (
<div className="cart-container">

<div className="cart-items">

    {cartItems.map((item) => (
  <div className="cart-item" key={item.id}>
<div className="cart-image">
  <img
   src={item.product.image}
   alt={item.product.name}
   />
</div>

<div className="cart-info">

         <h2>{item.product.name}</h2>

        <p className="cart-price">
           Price: ₹{item.product.price.toLocaleString("en-IN")}
            </p>

      <div className="cart-quantity">
 <button
    onClick={() =>
    updateCartMutation.mutate({
      id: item.id,
      quantity: item.quantity - 1
   })
  }
disabled={item.quantity <= 1 ||updateCartMutation.isPending}
>
-
 </button>
<span>{item.quantity}</span>

<button
  onClick={() =>updateCartMutation.mutate({
                    id: item.id,
                    quantity: item.quantity + 1})
                    }
       disabled={item.quantity >= item.product.stock ||updateCartMutation.isPending}
                  >
                    +
                  </button>
 </div>

{item.quantity >= item.product.stock && (
<p className="cart-stock-message">
    Maximum available quantity reached
</p>
)}

<p className="cart-subtotal">
  Subtotal: ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}</p>

<button
className="cart-remove"
onClick={() => removeCartMutation.mutate(item.id)}
disabled={removeCartMutation.isPending}
        >
   Remove
</button>

    </div>

 </div>
          ))}

 </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <p>Total: ₹{total.toLocaleString("en-IN")}</p>
<button
  className="place-order-button"
  onClick={() => navigate("/checkout")}
  disabled={cartItems.length === 0}
>
  Proceed to Checkout
</button>
        </div>
      </div>
    )}
  </div>
);
;
}

export default Cart;