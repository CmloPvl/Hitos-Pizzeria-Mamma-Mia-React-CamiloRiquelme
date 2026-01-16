import { useEffect, useState } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/pizzas");
        const data = await response.json();
        setPizzas(data);
      } catch (error) {
        console.error("Error al obtener las pizzas:", error);
      }
    };

    getPizzas();
  }, []);

  return (
    <main>
      {/* Header / Hero */}
      <Header />

      {/* Sección productos */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">🍕 Nuestras Pizzas</h2>
          <p className="text-muted">
            Elige tu favorita y disfrútala recién salida del horno
          </p>
        </div>

        {/* Grid de pizzas */}
        <div className="row g-5 justify-content-center">
          {pizzas.map((pizza) => (
            <div
              key={pizza.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
            >
              <CardPizza
                id={pizza.id}
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
