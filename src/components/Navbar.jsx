
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBasket, ArrowRight, X } from "lucide-react";
import { useCart } from "../Context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount, cartItems, searchTerm, setSearchTerm } = useCart();
  const [showCart, setShowCart] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        F<span>OO</span>D
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <a href="#menu">Menu</a>
        <a href="#services">Service</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-actions">
        <div className="search-wrapper">
          <button
            className="icon-button"
            aria-label="Search"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search size={19} />
          </button>

          {showSearch && (
            <div className="search-dropdown">
              <input
                type="text"
                placeholder="Search for food..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                autoFocus
              />

              <button
                onClick={() => {
                  setSearchTerm("");
                  setShowSearch(false);
                }}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        <div className="cart-wrapper">
          <button
            className="cart-button"
            aria-label="Shopping cart"
            onClick={() => setShowCart(!showCart)}
          >
            <ShoppingBasket size={20} />
            <span className="cart-count">{cartCount}</span>
          </button>

          {showCart && (
            <div className="cart-dropdown">
              <div className="cart-dropdown-header">
                <h3>Your Cart ({cartCount})</h3>
                <button onClick={() => setShowCart(false)} aria-label="Close cart">
                  <X size={18} />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
              ) : (
                <>
                  <div className="cart-dropdown-items">
                    {cartItems.map((item) => (
                      <div className="cart-dropdown-item" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <p>Qty: {item.quantity}</p>
                          <strong>
                            ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                          </strong>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-dropdown-total">
                    <span>Total</span>
                    <strong>₦{total.toLocaleString("en-NG")}</strong>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <Link to="/login" className="signin-button">
          Sign In <ArrowRight size={17} />
        </Link>

        <Link to="/signup" className="signup-button">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
