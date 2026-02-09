import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";
import "./MyOrders.css";

export default function MyOrders() {
  const { orders } = useContext(CartContext);
  const navigate = useNavigate();
  const [currentOrderIndex, setCurrentOrderIndex] = useState(0);
  const [viewMode, setViewMode] = useState("summary"); // summary or detailed

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="orders-header">
          <div>
            <h1>📦 My Orders</h1>
            <p className="orders-count">0 orders</p>
          </div>
          <div className="orders-header-buttons">
            <button className="btn-home" onClick={() => navigate("/")}>🏠 Home</button>
            <button className="btn-bikes" onClick={() => navigate("/bikes")}>🏍️ Continue Shopping</button>
            <button className="btn-cart" onClick={() => navigate("/cart")}>🛒 Cart</button>
          </div>
        </div>
        <div className="empty-orders">
          <div className="empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>Start shopping to place your first order!</p>
          <button className="btn-shop" onClick={() => navigate("/bikes")}>
            🏍️ Shop Now
          </button>
        </div>
      </div>
    );
  }

  const currentOrder = orders[currentOrderIndex];
  
  const goToNextOrder = () => {
    setCurrentOrderIndex((prev) => (prev + 1) % orders.length);
    setViewMode("summary");
  };

  const goToPreviousOrder = () => {
    setCurrentOrderIndex((prev) => (prev - 1 + orders.length) % orders.length);
    setViewMode("summary");
  };

  const renderPaymentDetails = () => {
    const { paymentMethod, paymentDetails } = currentOrder;
    
    return (
      <div className="payment-details-section">
        <h4>💳 Payment Details</h4>
        <div className="payment-info">
          <p><b>Payment Method:</b> {paymentMethod}</p>
          {paymentMethod === "Credit/Debit Card" && (
            <>
              <p><b>Card Number:</b> •••• •••• •••• {paymentDetails.cardNumber ? paymentDetails.cardNumber.slice(-4) : "****"}</p>
              <p><b>Card Holder:</b> {paymentDetails.cardHolder || "Not provided"}</p>
              <p><b>Expiry:</b> {paymentDetails.expiryDate || "Not provided"}</p>
            </>
          )}
          {(paymentMethod === "Phone Pay" || paymentMethod === "Google Pay") && (
            <>
              <p><b>UPI ID:</b> {paymentDetails.upiId || "Not provided"}</p>
              <p><b>Gateway:</b> {paymentMethod}</p>
            </>
          )}
          {paymentMethod === "Cash on Delivery" && (
            <p><b>Status:</b> Pay when you receive the bike</p>
          )}
        </div>
      </div>
    );
  };

  const renderDeliveryDetails = () => {
    const { deliveryAddress, deliveryDate, phoneNumber } = currentOrder;
    
    return (
      <div className="delivery-details-section">
        <h4>🚚 Delivery Details</h4>
        <div className="delivery-info">
          <p><b>Address:</b> {deliveryAddress || "Not specified"}</p>
          <p><b>Phone:</b> {phoneNumber || "Not provided"}</p>
          <p><b>Estimated Delivery:</b> {deliveryDate || "To be confirmed"}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="orders-container">
      <div className="orders-header">
        <div>
          <h1>📦 My Orders</h1>
          <p className="orders-count">{orders.length} order{orders.length !== 1 ? 's' : ''} | Viewing Order {currentOrderIndex + 1} of {orders.length}</p>
        </div>
        <div className="orders-header-buttons">
          <button className="btn-home" onClick={() => navigate("/")}>🏠 Home</button>
          <button className="btn-bikes" onClick={() => navigate("/bikes")}>🏍️ Continue Shopping</button>
          <button className="btn-cart" onClick={() => navigate("/cart")}>🛒 Cart</button>
        </div>
      </div>

      {/* Circular Carousel View */}
      <div className="orders-carousel">
        <button className="carousel-nav prev" onClick={goToPreviousOrder}>
          ❮ Previous
        </button>

        {/* Current Order Detail */}
        <div className="carousel-content">
          <div className="order-card-circular">
            {/* Order Header */}
            <div className="order-header-circular">
              <div className="order-info-circular">
                <h2>Order #{currentOrder.id}</h2>
                <p className="order-date">📅 {currentOrder.date}</p>
                <span className={`order-status ${currentOrder.paymentStatus.toLowerCase()}`}>
                  ✓ {currentOrder.paymentStatus}
                </span>
              </div>
              <div className="order-total-circular">
                <p className="total-label">Total Price</p>
                <p className="total-amount">₹{currentOrder.totalPrice.toLocaleString()}</p>
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="view-mode-toggle">
              <button 
                className={`mode-btn ${viewMode === "summary" ? "active" : ""}`}
                onClick={() => setViewMode("summary")}
              >
                📋 Summary
              </button>
              <button 
                className={`mode-btn ${viewMode === "detailed" ? "active" : ""}`}
                onClick={() => setViewMode("detailed")}
              >
                🔍 Detailed
              </button>
            </div>

            {/* Summary View */}
            {viewMode === "summary" && (
              <div className="order-items-circular">
                <h4>Items ({currentOrder.items.length})</h4>
                <div className="items-list-circular">
                  {currentOrder.items.map((item) => (
                    <div key={item.id} className="ordered-item-circular">
                      <div className="item-image-small">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="item-info-circular">
                        <h5>{item.name}</h5>
                        <p><b>Brand:</b> {item.brand}</p>
                        <p><b>Qty:</b> {item.quantity || 1} × {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed View */}
            {viewMode === "detailed" && (
              <div className="order-details-circular">
                <div className="details-row">
                  {renderPaymentDetails()}
                  {renderDeliveryDetails()}
                </div>
              </div>
            )}
          </div>
        </div>

        <button className="carousel-nav next" onClick={goToNextOrder}>
          Next ❯
        </button>
      </div>

      {/* Quick View of All Orders */}
      <div className="all-orders-quick-view">
        <h3>All Orders Overview</h3>
        <div className="orders-mini-list">
          {orders.map((order, index) => (
            <button 
              key={order.id} 
              className={`mini-order-card ${index === currentOrderIndex ? "active" : ""}`}
              onClick={() => {
                setCurrentOrderIndex(index);
                setViewMode("summary");
              }}
            >
              <p className="mini-order-id">Order #{order.id}</p>
              <p className="mini-order-date">{order.date}</p>
              <p className="mini-order-price">₹{order.totalPrice.toLocaleString()}</p>
              <p className="mini-order-method">{order.paymentMethod}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
