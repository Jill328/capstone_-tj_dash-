import React from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from "./components/header"
import Sidebar from "./components/sidebar"
import Navbar from "./components/navbar"

import LandingPage from "./pages/landing"
import RegisterPage from "./pages/register"
import LoginPage from "./pages/login"
import CategoriesPage from "./pages/categories"
import CategoryPage from "./pages/category"
import CartPage from "./pages/cart"
import CheckoutPage from "./pages/checkout"

import ShopperDashboard from "./pages/shopper"
import ShopperHistory from "./pages/shopper/history"
import ShopperOrderDetail from "./pages/shopper/order"
import ShopperProfile from "./pages/shopper/profile"

import DriverDashboard from "./pages/driver/index"
import DriverHistory from "./pages/driver/history"
import DriverJob from "./pages/driver/job"
import ProtectedRoute from "./routes/protectedRoute.jsx";

import PaymentPage from "./routes/payment";
import OrderSuccess from "./pages/order-success";



export default function App() {
  return (
    <BrowserRouter>
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100vh" }}>
      <div>
        <Header />
        <Navbar />
      </div>

        <div style={{ display: "flex", miniHeight: 0 }}>
            
           <Sidebar />
           
           <main style={{ flex: 1, padding: "20px", overflow: "auto" }}>
            
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
  
          <Route path="/shopper" element={<ProtectedRoute><ShopperDashboard /> </ProtectedRoute>} />
          <Route path="/shopper/history"element={<ProtectedRoute><ShopperHistory /> </ProtectedRoute>} />
          <Route path="/shopper/order/:id"element={<ProtectedRoute><ShopperOrderDetail /></ProtectedRoute>} />
          <Route path="/shopper/profile"element={<ProtectedRoute><ShopperProfile /></ProtectedRoute>} />

          <Route path="/driver"element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
          <Route path="/driver/history"element={<ProtectedRoute><DriverHistory /></ProtectedRoute>} />
          <Route path="/driver/job/:id"element={<ProtectedRoute><DriverJob /></ProtectedRoute>} />

          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/order/success" element={<OrderSuccess />} />

        
        </Routes>
        </main>
      </div>
    </div>
    </BrowserRouter>
  )
}
