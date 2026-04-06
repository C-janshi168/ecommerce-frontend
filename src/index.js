import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import Cart Provider (Global State)
import { CartProvider } from "./context/CartContext";

// Create root
const root = ReactDOM.createRoot(document.getElementById("root"));

// Wrap App inside CartProvider
root.render(
  <CartProvider>
    <App />
  </CartProvider>
);