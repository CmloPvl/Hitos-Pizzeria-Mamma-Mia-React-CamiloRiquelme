import { useContext } from "react";
import { CartContext } from "../CartContext";
import { formatNumber } from "../utils/formatNumber";

const CardPizza = ({ id, name, price, ingredients, img }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card shadow" style={{ width: "25rem" }}>
      <img src={img} className="card-img-top" alt={name} />

      <div className="card-body">
        <h3 className="card-title text-capitalize">{name}</h3>

        <hr />

        <ul className="list-unstyled text-muted">
          {ingredients.map((ing, i) => (
            <li key={i}>🍕 {ing}</li>
          ))}
        </ul>

        <hr />

        <h4>Precio: ${formatNumber(price)}</h4>

        <div className="d-flex justify-content-between mt-3">
          <button className="btn btn-outline-dark">👀 Ver más</button>
          <button
            className="btn btn-dark"
            onClick={() =>
              addToCart({ id, name, price, img })
            }
          >
            🛒 Añadir
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
