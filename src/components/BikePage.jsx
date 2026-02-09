import { useState, useContext } from "react";
import bikes from "../data/bikes";
import BikeNavbar from "./BikeNavbar";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import "./BikePage.css";

export default function BikePage() {
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotification, setShowNotification] = useState("");
  const { addToCart, cartItems, wishlistItems, isInWishlist, addToWishlist } = useContext(CartContext);
  const navigate = useNavigate();

  let filteredBikes = category === "All" ? bikes : bikes.filter(b => b.category === category);
  
  // Apply search filter
  if (searchTerm.trim()) {
    filteredBikes = filteredBikes.filter(b => 
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // If showing "All", prioritize Ducati, GT650, and Kawasaki bikes so their images appear at the top
  if (category === "All") {
    const score = (b) => {
      const name = (b.name || "").toLowerCase();
      const brand = (b.brand || "").toLowerCase();
      if (brand.includes("ducati")) return 0;
      if (name.includes("gt650")) return 1;
      if (brand.includes("kawasaki")) return 2;
      return 3;
    };

    filteredBikes = [...filteredBikes].sort((a, b) => score(a) - score(b));
  }

  // If showing "Touring Bikes", reverse the order (bottom images go to top, top images go to bottom)
  if (category === "Touring Bikes") {
    filteredBikes = [...filteredBikes].reverse();
  }

  const handleAddToCart = (bike) => {
    addToCart(bike);
    setShowNotification(`✅ ${bike.name} added to cart!`);
    setTimeout(() => setShowNotification(""), 3000);
  };

  const handleWishlist = (bike) => {
    const wasInWishlist = isInWishlist(bike.id);
    addToWishlist(bike);
    setShowNotification(wasInWishlist ? `💔 Removed from wishlist` : `❤️ Added to wishlist!`);
    setTimeout(() => setShowNotification(""), 3000);
  };

  return (
    <div className="bike-page">
      {showNotification && <div className="notification">{showNotification}</div>}
      
      <div className="bikes-header">
        <h1>🏍️ {category}</h1>
        <div className="top-buttons">
          <button className="nav-btn home-btn" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="nav-btn" onClick={() => navigate("/wishlist")}>❤️ Wishlist ({wishlistItems.length})</button>
          <button className="nav-btn cart-btn" onClick={() => navigate("/cart")}>🛒 Cart ({cartItems.length})</button>
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search by bike name, brand, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <BikeNavbar setCategory={setCategory} />

      <div className="bikes-grid">
        {filteredBikes.length > 0 ? (
          filteredBikes.map(bike => (
            <div key={bike.id} className="bike-card">
              <div className="bike-image-container">
                <img src={bike.image} alt={bike.name} className="bike-image" />
                <button 
                  className={`wishlist-btn ${isInWishlist(bike.id) ? 'active' : ''}`}
                  onClick={() => handleWishlist(bike)}
                  title={isInWishlist(bike.id) ? "Remove from wishlist" : "Add to wishlist"}
                >
                  ♡
                </button>
              </div>

              <div className="bike-details">
                <h3>{bike.name}</h3>
                <p><b>Brand:</b> {bike.brand}</p>
                <p><b>Engine:</b> {bike.engine}</p>
                <p><b>Power:</b> {bike.power}</p>
                <p><b>Top Speed:</b> {bike.topSpeed}</p>
                <p><b>Mileage:</b> {bike.mileage}</p>
                <p><b>Fuel:</b> {bike.fuelType}</p>
                <p className="price"><b>Price:</b> {bike.price}</p>

                <div className="bike-buttons">
                  <button className="btn btn-add" onClick={() => handleAddToCart(bike)}>
                    🛒 Add to Cart
                  </button>
                  <button className="btn btn-buy" onClick={() => navigate(`/checkout/${bike.id}`)}>
                    💳 Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>🔍 No bikes found</h3>
            <p>Try searching with different keywords</p>
          </div>
        )}
      </div>
    </div>
  );
}
