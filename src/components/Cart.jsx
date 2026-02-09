import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const formatInIndianCurrency = (num) => {
    if (num >= 10000000) {
      return (num / 10000000).toFixed(2).replace(/\.?0+$/, '') + ' Crore';
    } else if (num >= 100000) {
      return (num / 100000).toFixed(2).replace(/\.?0+$/, '') + ' Lakh';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(2).replace(/\.?0+$/, '') + ' K';
    } else if (num > 0) {
      return num.toLocaleString();
    }
    return '0';
  };

  const filteredItems = cartItems.filter(bike =>
    bike.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bike.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculateTotal = () => {
    return filteredItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[₹,]/g, ""));
      return total + (price * (item.quantity || 1));
    }, 0);
  };

  const calculateFullTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[₹,]/g, ""));
      return total + (price * (item.quantity || 1));
    }, 0);
  };

  return (
    <div className="cart-container">
      <div className="cart-header">
        <div>
          <h1>🛒 Your Cart</h1>
          <p className="cart-count">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart</p>
        </div>
        <div className="cart-header-buttons">
          <button className="btn-home" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="btn-wishlist" onClick={() => navigate("/wishlist")}>❤️ Wishlist</button>
          <button className="btn-orders" onClick={() => navigate("/orders")}>📦 My Orders</button>
        </div>
      </div>

      {cartItems.length > 0 && (
        <div className="search-container">
          <input
            type="text"
            placeholder="🔍 Search in cart..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      )}

      <div className="cart-content">
        {filteredItems.length > 0 ? (
          <div className="cart-items">
            {filteredItems.map((bike) => {
              const price = parseInt(bike.price.replace(/[₹,]/g, ""));
              const quantity = bike.quantity || 1;
              const itemTotal = price * quantity;

              return (
                <div key={bike.id} className="cart-item">
                  <div className="item-image">
                    <img src={bike.image} alt={bike.name} />
                  </div>

                  <div className="item-details">
                    <h3>{bike.name}</h3>
                    <p><b>Brand:</b> {bike.brand}</p>
                    <p><b>Engine:</b> {bike.engine}</p>
                    <p><b>Power:</b> {bike.power}</p>
                    <p><b>Price per unit:</b> <span className="price">{bike.price}</span></p>
                  </div>

                  <div className="quantity-control">
                    <button 
                      className="qty-btn minus"
                      onClick={() => updateQuantity(bike.id, quantity - 1)}
                    >
                      −
                    </button>
                    <span className="quantity">{quantity}</span>
                    <button 
                      className="qty-btn plus"
                      onClick={() => updateQuantity(bike.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="item-total">
                    <p className="total-label">Total</p>
                    <p className="total-price">₹{itemTotal >= 100000 ? formatInIndianCurrency(itemTotal) : itemTotal + ' Lakh'}</p>
                  </div>

                  <button 
                    className="btn-remove"
                    onClick={() => removeFromCart(bike.id)}
                    title="Remove from cart"
                  >
                    🗑️
                  </button>
                </div>
              );
            })}
          </div>
        ) : cartItems.length > 0 ? (
          <div className="no-results">
            <p>No bikes found in cart matching "{searchTerm}"</p>
          </div>
        ) : (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Start shopping to add bikes to your cart!</p>
            <button className="btn-shop" onClick={() => navigate("/bikes")}>
              🏍️ Continue Shopping
            </button>
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="cart-summary">
            <div className="summary-content">
              <div className="summary-item">
                <span>Subtotal:</span>
                <span>₹{calculateFullTotal() >= 100000 ? formatInIndianCurrency(calculateFullTotal()) : calculateFullTotal() + ' Lakh'}</span>
              </div>
              <div className="summary-item">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="summary-item">
                <span>Tax:</span>
                <span>₹{Math.round(calculateFullTotal() * 0.05) >= 100000 ? formatInIndianCurrency(Math.round(calculateFullTotal() * 0.05)) : Math.round(calculateFullTotal() * 0.05) + ' Lakh'}</span>
              </div>
              <div className="summary-total">
                <span>Total Price:</span>
                <span className="grand-total">₹{(calculateFullTotal() + Math.round(calculateFullTotal() * 0.05)) >= 100000 ? formatInIndianCurrency(calculateFullTotal() + Math.round(calculateFullTotal() * 0.05)) : (calculateFullTotal() + Math.round(calculateFullTotal() * 0.05)) + ' Lakh'}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button className="btn-continue" onClick={() => navigate("/bikes")}>
                ← Continue Shopping
              </button>
              <button className="btn-checkout" onClick={() => navigate("/checkout")}>
                Proceed to Payment →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
