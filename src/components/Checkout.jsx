import { useState, useContext, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import bikes from "../data/bikes";
import { CartContext } from "./CartContext";
import "./Checkout.css";

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartItems, placeOrder, clearCart } = useContext(CartContext);

  // Get bike details
  const bike = id ? bikes.find(b => b.id === parseInt(id)) : null;
  const items = bike ? [{ ...bike, quantity: 1 }] : cartItems;

  const [formData, setFormData] = useState({
    doorNumber: "",
    streetName: "",
    cityOrVillage: "",
    district: "",
    state: "",
    pincode: "",
    phoneNumber: "",
    paymentMethod: "",
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
    upiId: ""
  });
  const [deliveryDate, setDeliveryDate] = useState("");
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [postGreeting, setPostGreeting] = useState(false);
  const [paymentSaved, setPaymentSaved] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingTime, setProcessingTime] = useState(0);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const simpleMode = query.get("simple") === "1";

  // Countdown timer effect
  useEffect(() => {
    if (isProcessing) {
      const interval = setInterval(() => {
        setProcessingTime(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isProcessing]);

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      let priceStr = item.price.replace(/[₹,]/g, "").trim();
      let price = 0;
      if (priceStr.includes("Lakh")) {
        price = parseFloat(priceStr.replace("Lakh", "").trim()) * 100000;
      } else if (priceStr.includes("Cr")) {
        price = parseFloat(priceStr.replace("Cr", "").trim()) * 10000000;
      } else {
        price = parseInt(priceStr);
      }
      return total + (price * (item.quantity || 1));
    }, 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const confirmOrder = () => {
    if (!formData.doorNumber.trim() || !formData.streetName.trim() || !formData.cityOrVillage.trim() ||
      !formData.district.trim() || !formData.state.trim() || !formData.pincode.trim() ||
      !formData.phoneNumber.trim() || !formData.paymentMethod) {
      alert("Please fill all address fields and select a payment method");
      return;
    }

    // Validate payment details based on payment method
    if (formData.paymentMethod === "Credit/Debit Card") {
      if (!formData.cardNumber.trim() || !formData.cardHolder.trim() || !formData.expiryDate.trim() || !formData.cvv.trim()) {
        alert("Please fill all card details");
        return;
      }
    } else if (formData.paymentMethod === "Phone Pay" || formData.paymentMethod === "Google Pay") {
      if (!formData.upiId.trim()) {
        alert("Please enter your UPI ID");
        return;
      }
    }

    // Start payment processing
    setIsProcessing(true);
    setProcessingTime(0);

    // Simulate payment processing (3 seconds)
    setTimeout(() => {
      const date = new Date();
      date.setDate(date.getDate() + 5);
      setDeliveryDate(date.toLocaleString());

      // Place order with complete payment details
      const fullAddress = `${formData.doorNumber}, ${formData.streetName}, ${formData.cityOrVillage}, ${formData.district}, ${formData.state} - ${formData.pincode}`;

      // Build payment details object based on payment method
      const paymentDetails = {};
      if (formData.paymentMethod === "Credit/Debit Card") {
        paymentDetails.cardNumber = formData.cardNumber;
        paymentDetails.cardHolder = formData.cardHolder;
        paymentDetails.expiryDate = formData.expiryDate;
      } else if (formData.paymentMethod === "Phone Pay" || formData.paymentMethod === "Google Pay") {
        paymentDetails.upiId = formData.upiId;
      }

      placeOrder({
        totalPrice: calculateTotal(),
        paymentStatus: "Completed",
        deliveryAddress: fullAddress,
        paymentMethod: formData.paymentMethod,
        paymentDetails: paymentDetails,
        deliveryDate: date.toLocaleString(),
        phoneNumber: formData.phoneNumber
      });

      setIsProcessing(false);
      setOrderConfirmed(true);
    }, 3000);
  };

  const confirmDeliveryOnly = () => {
    if (!formData.doorNumber.trim() || !formData.streetName.trim() || !formData.cityOrVillage.trim() ||
      !formData.district.trim() || !formData.state.trim() || !formData.pincode.trim() ||
      !formData.phoneNumber.trim()) {
      alert("Please enter all address details and phone number");
      return;
    }
    const date = new Date();
    date.setDate(date.getDate() + 5);
    setDeliveryDate(date.toLocaleString());
    const fullAddress = `${formData.doorNumber}, ${formData.streetName}, ${formData.cityOrVillage}, ${formData.district}, ${formData.state} - ${formData.pincode}`;
    placeOrder({
      totalPrice: calculateTotal(),
      paymentStatus: "Pending",
      deliveryAddress: fullAddress,
      paymentMethod: "Delivery Only",
      paymentDetails: {},
      deliveryDate: date.toLocaleString(),
      phoneNumber: formData.phoneNumber
    });
    setOrderConfirmed(true);
  };

  // Show payment processing screen
  if (isProcessing) {
    return (
      <div className="payment-processing-overlay">
        <div className="payment-processing-container">
          <div className="processing-spinner"></div>
          <h2>Processing Payment...</h2>
          <p>Please wait while we securely process your payment</p>
          <div className="processing-timer">
            <span className="timer-text">Time elapsed: {processingTime}s</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(processingTime / 3) * 100}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (orderConfirmed && items.length > 0) {
    if (!postGreeting) {
      return (
        <div className="payment-success-fullscreen">
          <div className="success-container greeting-only">
            <div className="success-animation">
              <div className="checkmark">✓</div>
            </div>

            <h1 className="success-title">🎉 Thank You for Buying the Bike!</h1>
            <p className="success-subtitle">Your order has been confirmed and will be delivered soon</p>

            <p className="greeting-message">
              Thank you for choosing Prem's Bike Store! We're excited to get your new bike to you.
            </p>

            <div className="greeting-actions">
              <button
                className="btn-continue-main"
                onClick={() => setPostGreeting(true)}
              >
                ✅ Continue to Order Details
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (postGreeting) {
      return (
        <div className="payment-success-fullscreen">
          <div className="success-container full-details">
            <h2 className="success-subtitle">✅ Order Confirmed - Order Summary</h2>

            <div className="success-content">
              {/* Bike Details Removed as per request */}


              {/* Delivery Details */}
              <div className="delivery-card">
                <h3>🚚 Delivery Details</h3>
                <div className="delivery-info">
                  <p><b>Door Number:</b> {formData.doorNumber || "Not provided"}</p>
                  <p><b>Street Name:</b> {formData.streetName || "Not provided"}</p>
                  <p><b>City/Village:</b> {formData.cityOrVillage || "Not provided"}</p>
                  <p><b>District:</b> {formData.district || "Not provided"}</p>
                  <p><b>State:</b> {formData.state || "Not provided"}</p>
                  <p><b>Pincode:</b> {formData.pincode || "Not provided"}</p>
                  <p><b>Phone:</b> {formData.phoneNumber || "Not provided"}</p>
                  <p className="delivery-date"><b>Estimated Delivery:</b> {deliveryDate || (new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)).toLocaleString()}</p>
                </div>
              </div>

              {/* Payment Information */}
              <div className="payment-card">
                <h3>💳 Payment Information</h3>
                <div className="payment-summary">
                  <p><b>Payment Method:</b> {formData.paymentMethod || "Not selected"}</p>
                  {formData.paymentMethod === "Credit/Debit Card" && (
                    <>
                      <p><b>Card Number:</b> •••• •••• •••• {formData.cardNumber ? formData.cardNumber.slice(-4) : "****"}</p>
                      <p><b>Card Holder Name:</b> {formData.cardHolder || "Not provided"}</p>
                      <p><b>Status:</b> ✅ Payment Completed Successfully</p>
                    </>
                  )}
                  {(formData.paymentMethod === "Phone Pay" || formData.paymentMethod === "Google Pay") && (
                    <>
                      <p><b>UPI ID:</b> {formData.upiId || "Not provided"}</p>
                      <p><b>Payment Gateway:</b> {formData.paymentMethod}</p>
                      <p><b>Status:</b> ✅ Payment Completed Successfully</p>
                    </>
                  )}
                  {formData.paymentMethod === "Cash on Delivery" && (
                    <>
                      <p><b>Payment Mode:</b> Cash on Delivery</p>
                      <p><b>Status:</b> ⏳ Pay when you receive the bike</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <p className="thank-you-message">
              We'll send you updates on your phone number. Thank you for your purchase!
            </p>

            <div className="success-actions">
              <button className="btn-orders" onClick={() => navigate("/orders")}>
                📦 View My Orders
              </button>
              <button className="btn-home" onClick={() => navigate("/")}>
                🏠 Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }


  }

  if (simpleMode && !orderConfirmed) {
    return (
      <div className="checkout-container">
        <div className="delivery-simple">
          <h2>Delivery Address</h2>
          <div className="simple-row">
            <label>Door Number</label>
            <input type="text" name="doorNumber" value={formData.doorNumber} onChange={handleChange} placeholder="e.g., 123 or Flat 4A" />
          </div>
          <div className="simple-row">
            <label>Street Name</label>
            <input type="text" name="streetName" value={formData.streetName} onChange={handleChange} placeholder="e.g., Main Street" />
          </div>
          <div className="simple-row">
            <label>City/Village</label>
            <input type="text" name="cityOrVillage" value={formData.cityOrVillage} onChange={handleChange} placeholder="e.g., Mumbai" />
          </div>
          <div className="simple-row">
            <label>District</label>
            <input type="text" name="district" value={formData.district} onChange={handleChange} placeholder="e.g., Mumbai" />
          </div>
          <div className="simple-row">
            <label>State</label>
            <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="e.g., Maharashtra" />
          </div>
          <div className="simple-row">
            <label>Pincode</label>
            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="e.g., 400001" maxLength="6" />
          </div>
          <div className="simple-row">
            <label>Phone</label>
            <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone number" />
          </div>
          <div className="simple-actions">
            <button className="btn-confirm-small" onClick={confirmDeliveryOnly}>Confirm Delivery</button>
            <button className="btn-back" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <h1>💳 Payment & Delivery</h1>
        <button className="btn-back" onClick={() => navigate("/cart")}>← Back to Cart</button>
      </div>

      <div className="checkout-content">
        <form className="checkout-form">
          {/* Delivery Section */}
          <div className="form-section">
            <h2>📍 Delivery Address</h2>

            <div className="form-group">
              <label>Door Number *</label>
              <input
                type="text"
                name="doorNumber"
                placeholder="e.g., 123 or Flat 4A"
                value={formData.doorNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Street Name *</label>
              <input
                type="text"
                name="streetName"
                placeholder="e.g., Main Street, Park Road"
                value={formData.streetName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City/Village *</label>
                <input
                  type="text"
                  name="cityOrVillage"
                  placeholder="e.g., Mumbai, New Delhi"
                  value={formData.cityOrVillage}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>District *</label>
                <input
                  type="text"
                  name="district"
                  placeholder="e.g., Mumbai, Gurgaon"
                  value={formData.district}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  placeholder="e.g., Maharashtra, Delhi"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="e.g., 400001"
                  value={formData.pincode}
                  onChange={handleChange}
                  maxLength="6"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Enter your phone number"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="form-section">
            <h2>💳 Payment Method</h2>

            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Credit/Debit Card"
                  checked={formData.paymentMethod === "Credit/Debit Card"}
                  onChange={handleChange}
                />
                <span className="option-content">
                  <span className="option-icon">🏧</span>
                  <span className="option-text">
                    <strong>Credit/Debit Card</strong>
                    <small>Visa, MasterCard, Rupay</small>
                  </span>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Phone Pay"
                  checked={formData.paymentMethod === "Phone Pay"}
                  onChange={handleChange}
                />
                <span className="option-content">
                  <span className="option-icon">📱</span>
                  <span className="option-text">
                    <strong>Phone Pay</strong>
                    <small>Fast & Secure</small>
                  </span>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Google Pay"
                  checked={formData.paymentMethod === "Google Pay"}
                  onChange={handleChange}
                />
                <span className="option-content">
                  <span className="option-icon">🔵</span>
                  <span className="option-text">
                    <strong>Google Pay</strong>
                    <small>UPI Payment</small>
                  </span>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={formData.paymentMethod === "Cash on Delivery"}
                  onChange={handleChange}
                />
                <span className="option-content">
                  <span className="option-icon">💵</span>
                  <span className="option-text">
                    <strong>Cash on Delivery</strong>
                    <small>Pay when you receive</small>
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Card Payment Form */}
          {formData.paymentMethod === "Credit/Debit Card" && (
            <div className="form-section payment-details">
              <h3>💳 Card Details</h3>

              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  maxLength="19"
                  required
                />
              </div>

              <div className="form-group">
                <label>Cardholder Name *</label>
                <input
                  type="text"
                  name="cardHolder"
                  placeholder="John Doe"
                  value={formData.cardHolder}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date (MM/YY) *</label>
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="12/25"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV *</label>
                  <input
                    type="text"
                    name="cvv"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={handleChange}
                    maxLength="3"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* UPI Payment Form */}
          {(formData.paymentMethod === "Phone Pay" || formData.paymentMethod === "Google Pay") && (
            <div className="form-section payment-details">
              <h3>{formData.paymentMethod === "Phone Pay" ? "📱 Phone Pay" : "🔵 Google Pay"} UPI ID</h3>

              <div className="upi-scanner-section">
                <div className="form-group">
                  <label>UPI ID *</label>
                  <input
                    type="text"
                    name="upiId"
                    placeholder="yourname@upi"
                    value={formData.upiId}
                    onChange={handleChange}
                    required
                  />
                  <small>Enter your UPI ID (e.g., mobile@upi)</small>
                </div>

                <div className="scanner-button">
                  <button type="button" className="btn-scanner">
                    📱 Scan QR Code
                  </button>
                  <p className="scanner-hint">Alternatively, scan the QR code with your {formData.paymentMethod}</p>
                </div>
              </div>
            </div>
          )}
        </form>

        {/* Order Summary Sidebar */}
        <div className="order-summary">
          <h3>📦 Order Summary</h3>

          <div className="summary-items">
            {items.map((item, i) => (
              <div key={i} className="summary-row">
                <div>
                  <p className="item-name">{item.name}</p>
                  <p className="item-qty">Qty: {item.quantity || 1}</p>
                </div>
                <p className="item-price">
                  ₹{(parseInt(item.price.replace(/[₹,]/g, "")) * (item.quantity || 1)).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total Amount</span>
            <span className="total-price">₹{calculateTotal().toLocaleString()}</span>
          </div>

          <button
            type="button"
            className="btn-confirm"
            onClick={confirmOrder}
          >
            Complete Payment
          </button>

          <button
            type="button"
            className="btn-continue"
            onClick={() => navigate("/cart")}
          >
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
