import { useEffect, useMemo, useState } from "react";
import { db } from "../utils/db";

export const useCart = () => {
  const intialCart = () => {
    const localStorageCart = localStorage.getItem("cart");
    return localStorageCart ? JSON.parse(localStorageCart) : [];
  };

  const [guitarras] = useState(db);
  const [cart, setCart] = useState(intialCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addCart(item) {
    const indexItem = cart.findIndex((g) => g.id == item.id);

    if (indexItem < 0) {
      item.quantity = 1;
      setCart([...cart, item]);
    } else {
      let newCart = [...cart];
      if (newCart[indexItem].quantity < 5) {
        newCart[indexItem].quantity++;
        setCart(newCart);
      }
    }
    saveLocalStorge();
  }

  const removeQuantity = (item) => {
    const indexItem = cart.findIndex((g) => g.id == item.id);
    let newCart = [...cart];
    if (newCart[indexItem].quantity > 1) {
      newCart[indexItem].quantity--;
      setCart(newCart);
    }
  };

  function removeFromCart(item) {
    setCart((prev) => {
      return prev.filter((i) => i !== item) ?? [];
    });
  }

  const total = useMemo(
    () => cart.reduce((total, item) => total + item?.price * item?.quantity, 0),
    [cart]
  );
  return {
    guitarras,
    cart,
    setCart,
    addCart,
    removeQuantity,
    removeFromCart,
    total
  };
};
