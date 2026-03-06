import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux"; 
import HomePage from "./components/screens/HomePage";
import ProtectedRoute from "./components/screens/ProtectedRoute"; // Make sure ProtectedRoute is set up correctly
import AdminRoute from "./components/screens/AdminRoute";
import LoginPage from "./components/screens/LoginPage";
import Navbar from "./components/screens/Navbar";
import ShopPage from "./components/screens/Shop";
import CartPage from "./components/screens/CartPage";
import Register from "./components/screens/RegisterPage";
import CheckoutPage from "./components/screens/CheckOutPage";
import AdminPage from "./components/screens/AdminPage";
import Footer from "./components/screens/Footer";
import { checkUserSession } from "./components/firebase/auth"; 

function App() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth); 

  useEffect(() => {
    if (user) {
      console.log("User in App component:", user);
    } else {
      dispatch(checkUserSession());
    }
  }, [user, dispatch]);

  if (loading) {
    return <div>Loading...</div>; 
  }

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPage />
              </AdminRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/shop"
            element={
              <ProtectedRoute>
                <ShopPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
