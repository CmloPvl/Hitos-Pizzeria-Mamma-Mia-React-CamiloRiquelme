import { useContext } from "react";
import { CartContext } from "../CartContext";
import { UserContext } from "../UserContext";
import { formatNumber } from "../utils/formatNumber";

const Cart = () => {
  const { cart, total, increase, decrease } = useContext(CartContext);
  const { token } = useContext(UserContext);

  return (
    <div className="container py-5">
      {/* Título */}
      <h2 className="mb-4 fw-bold">🛒 Tu pedido</h2>

      {cart.length === 0 && (
        <div className="alert alert-warning text-center">
          Tu carrito está vacío 🍕
        </div>
      )}

      {/* Lista de productos */}
      <div className="row g-4">
        {cart.map((item) => (
          <div key={item.id} className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center gap-4">
                {/* Imagen */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="rounded"
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                  }}
                />

                {/* Info */}
                <div className="flex-grow-1">
                  <h5 className="mb-1 text-capitalize fw-semibold">
                    {item.name}
                  </h5>
                  <p className="mb-0 text-muted">
                    ${formatNumber(item.price)} c/u
                  </p>
                </div>

                {/* Controles */}
                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => decrease(item.id)}
                  >
                    ➖
                  </button>

                  <span className="fw-bold px-2">{item.count}</span>

                  <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => increase(item.id)}
                  >
                    ➕
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-end ms-4">
                  <p className="mb-0 fw-bold">
                    ${formatNumber(item.price * item.count)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen */}
      {cart.length > 0 && (
        <div className="card shadow-sm border-0 mt-5">
          <div className="card-body d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold">
              Total: ${formatNumber(total)}
            </h4>

            <button
              className="btn btn-success btn-lg px-4"
              disabled={!token}
            >
              {token ? "💳 Pagar pedido" : "🔒 Inicia sesión para pagar"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
