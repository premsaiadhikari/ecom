import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";

function Account() {
  const navigate = useNavigate();
  const { cartItems } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ position: "fixed", top: "20px", right: "20px", display: "flex", gap: "10px", zIndex: 100 }}>
        <button onClick={() => navigate("/cart")} style={{ padding: "10px 15px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>🛒 Cart ({cartItems.length})</button>
        <button onClick={() => navigate("/bikes")} style={{ padding: "10px 15px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>🏠 Home</button>
      </div>

      <h2>My Account</h2>

      <h4>My Orders</h4>
      <p>No orders yet</p>

      <h4>My Wishlist</h4>
      <p>No wishlist items</p>

      <h4>Help Center</h4>
      <p>Email: support@reddysbikes.com</p>

      <h4>Account Settings</h4>
      <p>Profile | Address | Security</p>
    </div>
  );
}

export default Account;
