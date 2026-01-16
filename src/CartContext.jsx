import { createContext, useMemo, useState } from "react";
import { pizzaCart } from "./assets/js/pizzas.js";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    pizzaCart.map((item) => ({ ...item }))
  );

  // ➕ Agregar pizza desde Home
  const addToCart = (pizza) => {
    setCart((prevCart) => {
      const found = prevCart.find((item) => item.id === pizza.id);

      if (found) {
        return prevCart.map((item) =>
          item.id === pizza.id
            ? { ...item, count: item.count + 1 }
            : item
        );
      }

      return [...prevCart, { ...pizza, count: 1 }];
    });
  };

  // ➕ aumentar desde Cart
  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, count: item.count + 1 }
          : item
      )
    );
  };

  // ➖ disminuir desde Cart
  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, count: item.count - 1 }
            : item
        )
        .filter((item) => item.count > 0)
    );
  };

  // ❌ eliminar
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // 💰 total sincronizado
  const total = useMemo(() => {
    return cart.reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        addToCart,
        increase,
        decrease,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
