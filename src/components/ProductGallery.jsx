import { useContext, useState } from "react";
import { CartContext } from "./CartContext.jsx";
import products from "../data/products";
import { useNavigate } from "react-router-dom";
import "./ProductGallery.css";

function ProductGallery() {
  const { cartItems, addToCart } = useContext(CartContext);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredBikes = products.filter((bike) =>
    bike.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search bikes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={() => navigate("/cart")}>
          Cart ({cartItems.length})
        </button>
      </div>

      {/* Bikes Grid */}
      <div className="gallery">
        {filteredBikes.map((bike) => (
          <div key={bike.id} className="card">
            <img src={bike.image} alt={bike.name} />

            <h3>{bike.name}</h3>

            <p><strong>Brand:</strong> {bike.brand}</p>
            <p><strong>Engine:</strong> {bike.engine}</p>
            <p><strong>Power:</strong> {bike.power}</p>
            <p><strong>Top Speed:</strong> {bike.topSpeed}</p>
            <p><strong>Mileage:</strong> {bike.mileage}</p>
            <p><strong>Fuel Type:</strong> {bike.fuelType}</p>
            <p><strong>Category:</strong> {bike.category}</p>

            <p className="price">
              <strong>Price:</strong> {bike.price}
            </p>

            {/* Actions */}
            <button onClick={() => addToCart(bike)}>
              Add to Cart
            </button>

            {bike.price !== "Discontinued" && (
              <button onClick={() => navigate(`/checkout/${bike.id}`)}>
                Buy
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductGallery;
