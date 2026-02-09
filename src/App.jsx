import Login from "./components/Login.jsx";
import Home from "./components/Home.jsx";
import ProductGallery from "./components/ProductGallery.jsx";
import Checkout from "./components/Checkout.jsx";
import Account from "./components/Account.jsx";
import Cart from "./components/Cart.jsx";
import BikePage from "./components/BikePage.jsx";
import Wishlist from "./components/Wishlist.jsx";
import MyOrders from "./components/MyOrders.jsx";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./components/CartContext";

function ProtectedRoute({ children }) {
  const { user } = useContext(CartContext);
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/bikes" element={<ProtectedRoute><BikePage /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/checkout/:id" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
