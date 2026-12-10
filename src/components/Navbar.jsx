
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";
import "./Navbar.css";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

 const { cartQuery } = useCart();
 const { wishlistQuery } = useWishlist();
const cartCount = cartQuery.data?.length || 0;
const wishlistCount = wishlistQuery.data?.length || 0;
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        KAIROS<span>.</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>

        
<Link to="/wishlist" className="navbar-wishlist">
  Wishlist
  {wishlistCount > 0 && (
    <span className="wishlist-count">{wishlistCount}</span>
  )}
</Link>


 <Link to="/cart" className="navbar-cart">
  Cart
  {cartCount > 0 && (
    <span className="cart-count">{cartCount}</span>
  )}
</Link>
        <Link to="/orders">My Orders</Link>

{user ? (
  <div className="navbar-user">
<Link to="/profile" className="navbar-profile">
  {user?.name?.charAt(0).toUpperCase()}
</Link>
    <button className="navbar-logout" onClick={handleLogout}>
      Logout
    </button>
  </div>
) : (
  <>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
  </>
)}
      </div>
    </nav>
  );
}

export default Navbar;
