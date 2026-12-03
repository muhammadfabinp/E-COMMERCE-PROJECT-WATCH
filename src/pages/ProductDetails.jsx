import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productService";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import "../styles/ProductDetails.css";


function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const { addCartMutation } = useCart();
  const { id } = useParams();

  const isLoggedIn = useSelector(
  (state) => state.auth.isLoggedIn
);

const navigate = useNavigate();

  const { data, isPending, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  if (isPending) return <h2>Loading...</h2>;

  if (isError) return <h2>Something went wrong!</h2>;


return (
  <div className="details-page">

    <div className="details-container">

<div className="details-image">
  <img src={data.image} alt={data.name} />
</div>

<div className="details-info">

  <p className="details-label">KAIROS COLLECTION</p>

    <h1>{data.name}</h1>

  <h2 className="details-price">
          ₹{data.price.toLocaleString("en-IN")}
</h2>

<p>{data.description}</p>

<p>{data.category}</p>

{data.stock > 0 ? (
<p className="details-stock in-stock">
  In Stock ({data.stock} available)
</p>
        ) : (
  <p className="details-stock out-stock">
    Out of Stock
  </p>
)}

{data.stock > 0 && (
<div className="details-quantity">

<button
  onClick={() => setQuantity(quantity - 1)}
   disabled={quantity <= 1}
      >
     -
    </button>

<span>{quantity}</span>

<button
onClick={() => setQuantity(quantity + 1)}
disabled={quantity >= data.stock}
>
+
</button>

</div>
)}

{data.stock > 0 && (
<button
    className="details-cart-button"
    onClick={() =>{  
      if (!isLoggedIn) {
    navigate("/login");
    return;
  }
    addCartMutation.mutate({
      productId: data.id,
      quantity: quantity,
})}
}
disabled={addCartMutation.isPending}
          >
{addCartMutation.isPending ? "Adding..." : "Add to Cart"}
</button>
        )}

      </div>
    </div>
  </div>
);

}

export default ProductDetails;