import Header from "./components/Header";
import Guitarra from "./components/Guitarra";
import { useCart } from "./hook/useCart";

function App() {
  const{guitarras,cart,setCart,addCart,removeFromCart,removeQuantity,total}=useCart()
  return (
    <>
      <Header
        addCart={(item) => addCart(item)}
        carts={cart}
        removeQuantity={(item) => removeQuantity(item)}
        removeFromCart={(item) => removeFromCart(item)}
        removeAllCart={() => setCart([])}
        total={total}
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
