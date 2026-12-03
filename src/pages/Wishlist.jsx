import { useWishlist } from "../hooks/useWishlist";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import { useCart } from "../hooks/useCart";
import "../styles/Wishlist.css";


function Wishlist() {
  const { wishlistQuery,removeWishlistMutation } = useWishlist();
  const { addCartMutation } = useCart();
  const { data: products, isPending, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const {data: wishlist,isPending: wishlistLoading,isError: wishlistError} = wishlistQuery;

  if (isPending || wishlistLoading) return <h2>Loading wishlist...</h2>;
  if (isError || wishlistError) return <h2>Something went wrong!</h2>;

  const wishlistItems = wishlist.map((item) => {
    const product = products.find(
      (product) => product.id === item.productId
    );

    return { ...item, product };
  }).filter((item) => item.product);

  return (
  <div className="wishlist-page">
    <div className="wishlist-header">
      <p className="wishlist-subtitle">YOUR KAIROS SELECTION</p>
      <h1>My Wishlist</h1>
      <p>Your favourite pieces, saved for the perfect moment.</p>
    </div>

    {wishlistItems.length === 0 ? (
      <h2 className="wishlist-empty">Your wishlist is empty</h2>
    ) : (
      <div className="wishlist-grid">
    {wishlistItems.map((item) => (
  <div className="wishlist-card" key={item.id}>
    <div className="wishlist-image">
<img
   src={item.product.image}
  alt={item.product.name}
 />
</div>

<div className="wishlist-info">
<h2>{item.product.name}</h2>

<p className="wishlist-price">
  ₹{item.product.price.toLocaleString("en-IN")}
</p>

  <button
    className="wishlist-move-button"
    onClick={() => {
    addCartMutation.mutate( {productId: item.product.id,quantity: 1},{onSuccess: () => {
        removeWishlistMutation.mutate(item.id);
      }
    }
);
}}
   disabled={addCartMutation.isPending ||removeWishlistMutation.isPending}
>
Move to Cart
</button>

<button
className="wishlist-remove-button"
onClick={() => removeWishlistMutation.mutate(item.id)}
disabled={removeWishlistMutation.isPending}
>
Remove
</button>
  </div>
          </div>
))}
</div>
    )}
</div>
);
}

export default Wishlist;