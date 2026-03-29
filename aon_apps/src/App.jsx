import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/customer/Dashboard";
import Cart from "./pages/customer/Cart";
import OrderHistory from "./pages/customer/OrderHistory";

function App() {
  const [cart, setCart] = useState([]);
  const userId = 1;

  // Fungsi menambahkan produk ke cart
  //production mode
  // const addToCart = (product) => {
  //   console.log("Added to cart:", product);
  //   setCart(prev => [...prev, product]); // penting: spread array lama
  // };
  //dev mode
  const addToCart = (product) => {
  setCart(prev => {
    const exists = prev.find(p => p.productId === product.productId);
    if (exists) return prev; // skip jika sudah ada
    return [...prev, product];
  });
};

  // Fungsi checkout (sementara alert)
  const handleCheckout = () => {
    alert("Checkout dipanggil!");
    setCart([]); // reset cart
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} handleCheckout={handleCheckout} />} />
        <Route path="/orders" element={<OrderHistory userId={userId} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
