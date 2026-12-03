import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import { Link } from "react-router-dom";
import { useWishlist } from "../hooks/useWishlist";
import { useState } from "react";
import "../styles/Products.css";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const { addWishlistMutation,removeWishlistMutation,wishlistQuery } = useWishlist();
  const {data: wishlist = [],isPending: getPending} = wishlistQuery;
  const { data, isPending, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isPending) return <h2>Loading products...</h2>;

  if (isError) return <h2>Something went wrong!</h2>;

  if (data.length === 0) {
  return <h2>No products available</h2>;
}

const filteredProducts = selectedCategory === "All"
    ? data 
    : data.filter(
        (item) => item.category === selectedCategory
      );

 const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === "low-high") {
    return a.price - b.price;
  }

  if (sortOrder === "high-low") {
    return b.price - a.price;
  }

  return 0;
});   

const searchedProducts = sortedProducts.filter((item) =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);

const productsPerPage = 6;
const totalPages = Math.ceil(
  searchedProducts.length / productsPerPage
);

const lastIndex = currentPage * productsPerPage;
const firstIndex = lastIndex - productsPerPage;
const currentProducts = searchedProducts.slice(firstIndex,lastIndex);

return (
  <main className="products-page">

 <section className="products-header">
      <p className="products-subtitle">THE KAIROS COLLECTION</p>
      <h1>Discover Timeless Elegance</h1>
      <p>Explore our exclusive collection of timepieces.</p>
</section>

<section className="products-controls">
<input
        className="products-search"
        type="text"
        placeholder="Search your perfect timepiece..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />

<div className="category-filters">
        {["All", "Men", "Women", "Unisex"].map((category) => (
<button
  key={category}
  className={selectedCategory === category ? "active" : ""}
  onClick={() => {
  setSelectedCategory(category);
  setCurrentPage(1);
            }}
          >
{category}
</button>
        ))}
      </div>

<select
  className="products-sort"
  value={sortOrder}
  onChange={(e) => {
  setSortOrder(e.target.value);
  setCurrentPage(1);
        }}
      >
<option value="default">Default</option>
<option value="low-high">Price: Low to High</option>
<option value="high-low">Price: High to Low</option>
</select>
</section>

{searchedProducts.length === 0 ? (
      <h2 className="no-products">No products found!</h2>
    ) : (
<section className="products-grid">
    {currentProducts.map((product) => {
  const wishlistItem = wishlist.find(
            (item) => item.productId === product.id
   );

return (
 <article className="product-card" key={product.id}>
    <div className="product-image">
  <img src={product.image} alt={product.name} />
   </div>

<div className="product-info">
     <h2>{product.name}</h2>

      <p className="product-price">
         ₹{product.price.toLocaleString("en-IN")}
      </p>

      <p className={product.stock > 0 ? "in-stock" : "out-stock"}>
                  {product.stock > 0
                    ? `In Stock (${product.stock} available)`
                    : "Out of Stock"}
      </p>
<Link
 to={`/products/${product.id}`}
                  className="details-button"
 >
View Details
</Link>
<button
className="wishlist-button"
onClick={() => {
if (wishlistItem) {
 removeWishlistMutation.mutate(wishlistItem.id);
 } 
 else {
   addWishlistMutation.mutate(product.id);
}
}}
   disabled={getPending ||addWishlistMutation.isPending || removeWishlistMutation.isPending }
                >
  {wishlistItem
      ? "Remove from Wishlist"
      : "Add to Wishlist"}
        </button>
         </div>
    </article>
          );
        })}
 </section>
    )}

{searchedProducts.length > 0 && (
      <div className="products-pagination">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>{currentPage} / {totalPages}</span>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    )}
    <div className="products-links">
      <Link to="/cart">Go to Cart</Link>
      <Link to="/wishlist">Go to Wishlist</Link>
    </div>
  </main>
);
;
}

export default Products;