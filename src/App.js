import React from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AppNavbar from "./components/AppNavbar";
import AuthModal from "./components/AuthModal";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import AccountPage from "./pages/AccountPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app-shell d-flex flex-column min-vh-100">
          <AppNavbar />

          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/account" element={<AccountPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer />
          <CartDrawer />
          <AuthModal />
          <ToastContainer position="bottom-right" autoClose={2200} newestOnTop />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
