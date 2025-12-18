import { useEffect, useState } from "react";
import Header from "./components/Header";
import Guitarra from "./components/Guitarra";
import { db } from "./utils/db";

function App() {

  const intialCart=()=>{
    const localStorageCart=localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart):[]
  }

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

  return (
    <>
      <Header
        addCart={(item) => addCart(item)}
        carts={cart}
        removeQuantity={(item) => removeQuantity(item)}
        removeFromCart={(item) => removeFromCart(item)}
        removeAllCart={() => setCart([])}
      />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {guitarras.map((item) => (
            <Guitarra
              key={item.id}
              guitarra={item}
              addCart={() => {
                addCart(item);
              }}
            />
          ))}
        </div>
      </main>

      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
