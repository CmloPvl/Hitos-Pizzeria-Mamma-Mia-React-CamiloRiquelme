import 'bootstrap/dist/css/bootstrap.min.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./CartContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/Hito-2-Pizzeria-Mamma-Mia-React-CamiloRiquelme">
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
);
