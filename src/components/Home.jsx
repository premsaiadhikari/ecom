import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import motorbikeLogo from "../assets/motorbike-logo.svg";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const { user, logoutUser, cartItems, wishlistItems, orders } = useContext(CartContext);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="home">
      {/* Navbar */}
      <nav className="premium-navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <div className="brand-logo-wrapper">
              <img src={motorbikeLogo} alt="Motorbike logo" className="animated-logo" />
            </div>
            <h1 className="brand-name">Prem's BikeHub</h1>
          </div>
          <div className="navbar-greeting">Welcome, <span className="user-name">{user}</span>!</div>
          <div className="navbar-actions">
            <button className="nav-btn" onClick={() => navigate("/bikes")}>
              <span className="nav-icon">🏍️</span>
              <span className="nav-text">Shop</span>
            </button>
            <button className="nav-btn cart-btn" onClick={() => navigate("/cart")}>
              <span className="nav-icon">🛒</span>
              <span className="nav-text">Cart</span>
              {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}
            </button>
            <button className="nav-btn" onClick={() => navigate("/wishlist")}>
              <span className="nav-icon">❤️</span>
              <span className="nav-text">Wishlist</span>
              {wishlistItems.length > 0 && <span className="cart-badge">{wishlistItems.length}</span>}
            </button>
            <button className="nav-btn" onClick={() => navigate("/orders")}>
              <span className="nav-icon">📦</span>
              <span className="nav-text">Orders</span>
            </button>
            <button className="nav-btn logout" onClick={handleLogout}>
              <span className="nav-icon">🚪</span>
              <span className="nav-text">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Ride the Future</h1>
            <p className="hero-subtitle">Experience premium motorcycles at unbeatable prices</p>
            <p className="hero-description">Discover exclusive bikes, expert service, and seamless shopping experience</p>
            <div className="hero-cta">
              <button className="btn-primary" onClick={() => navigate("/bikes")}>
                <span>Explore Bikes</span>
                <span className="arrow">→</span>
              </button>
              <button className="btn-secondary" onClick={() => navigate("/bikes")}>
                View Collections
              </button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <img src="/bikeshome.jpg" alt="Premium Bikes Collection" className="hero-image" />
            <div className="hero-badge">PREMIUM COLLECTION</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">🏍️</div>
            <div className="stat-number">500+</div>
            <div className="stat-label">Bikes Available</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">😊</div>
            <div className="stat-number">15K+</div>
            <div className="stat-label">Satisfied Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">🚚</div>
            <div className="stat-number">24-48H</div>
            <div className="stat-label">Fast Delivery</div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="benefits-header">
          <h2>Why Choose Prem's BikeHub?</h2>
          <p>Experience excellence in every aspect</p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">💎</div>
            <h3>Premium Quality</h3>
            <p>Hand-selected bikes from top manufacturers with authenticity guarantees</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive pricing with flexible EMI options and exclusive discounts</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Warranty & Support</h3>
            <p>Complete warranty coverage and 24/7 customer support for peace of mind</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Fast Shipping</h3>
            <p>Express delivery within 24-48 hours to your doorstep across the country</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🔒</div>
            <h3>Secure Payments</h3>
            <p>Multiple payment options with end-to-end encryption for your safety</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🎯</div>
            <h3>Expert Guidance</h3>
            <p>Get expert advice from our motorcycle specialists for the perfect choice</p>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="featured">
        <div className="featured-header">
          <h2>Featured Collections</h2>
          <p>Browse our best-selling bikes</p>
        </div>
        <div className="featured-grid">
          <div className="featured-item">
            <div className="featured-icon">🏁</div>
            <h3>Sports Bikes</h3>
            <p>High-performance racing machines</p>
          </div>
          <div className="featured-item">
            <div className="featured-icon">🛣️</div>
            <h3>Cruisers</h3>
            <p>Comfortable long-distance rides</p>
          </div>
          <div className="featured-item">
            <div className="featured-icon">🏔️</div>
            <h3>Adventure</h3>
            <p>Off-road exploration bikes</p>
          </div>
          <div className="featured-item">
            <div className="featured-icon">🏙️</div>
            <h3>City Bikes</h3>
            <p>Perfect for urban commuting</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="testimonials-header">
          <h2>What Our Customers Say</h2>
          <p>Join thousands of happy riders</p>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Incredible quality and service! My dream bike at an amazing price. Highly recommend!"</p>
            <p className="testimonial-author">- Raj Kumar</p>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Fast delivery and excellent customer support. This is my go-to bike store now!"</p>
            <p className="testimonial-author">- Priya Sharma</p>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">"Best collection I've found. The warranty coverage is also very comprehensive."</p>
            <p className="testimonial-author">- Arjun Singh</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta">
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Find the perfect bike that matches your style and budget</p>
          <button className="btn-large" onClick={() => navigate("/bikes")}>
            <span>Shop Now</span>
            <span className="arrow">→</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="premium-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <p>Prem's BikeHub - Your ultimate destination for premium motorcycles and exceptional service.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => navigate("/bikes")}>Shop Bikes</button></li>
              <li><button onClick={() => navigate("/cart")}>My Cart</button></li>
              <li><button onClick={() => navigate("/orders")}>My Orders</button></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li>Email: support@premsbikehub.com</li>
              <li>Phone: 1-800-BIKES-HUB</li>
              <li>Hours: 24/7 Support</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Prem's BikeHub. All rights reserved. | Ride Safe, Ride Smart</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
