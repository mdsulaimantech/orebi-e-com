import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthContext.jsx";
import CartProvider from "./context/CartContext.jsx";
import OpenCardProvider from "./context/OpenCardContext";
createRoot(document.getElementById("root")).render(
  <StrictMode>
  
      <AuthProvider>
        <CartProvider>
          <OpenCardProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </OpenCardProvider>
        </CartProvider>
      </AuthProvider>
   
  </StrictMode>,
);
