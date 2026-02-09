import { useContext } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlistItems, addToCart, removeFromWishlist, addToWishlist } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (bike) => {
    addToCart(bike);
    removeFromWishlist(bike.id);
  };

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <div>
          <h1>❤️ My Wishlist</h1>
          <p className="wishlist-count">{wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} in wishlist</p>
        </div>
        <div className="wishlist-header-buttons">
          <button className="btn-home" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="btn-bikes" onClick={() => navigate("/bikes")}>🏍️ Continue Shopping</button>
          <button className="btn-cart" onClick={() => navigate("/cart")}>🛒 Cart</button>
        </div>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="wishlist-grid">
          {wishlistItems.map((bike) => (
            <div key={bike.id} className="wishlist-item">
              <div className="item-image">
                <img src={bike.image} alt={bike.name} />
                <button 
                  className="remove-btn"
                  onClick={() => removeFromWishlist(bike.id)}
                  title="Remove from wishlist"
                >
                  ✕
                </button>
              </div>

              <div className="item-content">
                <h3>{bike.name}</h3>
                <p><b>Brand:</b> {bike.brand}</p>
                <p><b>Engine:</b> {bike.engine}</p>
                <p><b>Power:</b> {bike.power}</p>
                <p><b>Top Speed:</b> {bike.topSpeed}</p>
                <p><b>Mileage:</b> {bike.mileage}</p>
                <p className="price"><b>Price:</b> {bike.price}</p>

                <div className="item-buttons">
                  <button 
                    className="btn-cart-add"
                    onClick={() => handleAddToCart(bike)}
                  >
                    🛒 Add to Cart
                  </button>
                  <button 
                    className="btn-buy"
                    onClick={() => navigate(`/checkout/${bike.id}`)}
                  >
                    💳 Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-wishlist">
          <div className="empty-icon">❤️</div>
          <h2>Your wishlist is empty</h2>
          <p>Add your favorite bikes to your wishlist!</p>
          <button className="btn-shop" onClick={() => navigate("/bikes")}>
            🏍️ Start Shopping
          </button>
        </div>
      )}
    </div>
  );
}
