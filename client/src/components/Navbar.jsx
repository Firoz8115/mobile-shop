import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  const [search, setSearch] = useState("");

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        📱 Mobile Shop
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <a href="/#products">Products</a>

        <a href="/#categories">Categories</a>
      </div>

      <div className="nav-actions">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search phones..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>🔍</span>
        </div>

        <Link to="/cart" className="cart-link">
          🛒 Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;