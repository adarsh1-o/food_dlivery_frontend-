import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import RestaurantDetailsPage from "./pages/RestaurantDetailsPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import MacroMealsPage from "./pages/MacroMealsPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <Router>
      {isLoggedIn ? (
        <>
          <Navbar onSearch={handleSearch} searchQuery={searchQuery} />
          <Routes>
            <Route
              path="/"
              element={<HomePage searchQuery={searchQuery} onSearch={handleSearch} />}
            />
            <Route path="/restaurant/:id" element={<RestaurantDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/macro-meals" element={<MacroMealsPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        
        </>
      ) : (
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
