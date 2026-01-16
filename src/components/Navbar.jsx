import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../CartContext";
import { formatNumber } from "../utils/formatNumber";

const Navbar = () => {
  const { total } = useContext(CartContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-4 py-3">
      <div className="container-fluid">
        {/* Logo / Marca */}
        <Link to="/" className="navbar-brand fw-bold fs-4">
          🍕 Mamma Mia!
        </Link>

        {/* Botón mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Contenido */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* Links izquierda */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-2">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                🍕 Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/login" className="nav-link">
                🔐 Login
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/register" className="nav-link">
                📝 Register
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/profile" className="nav-link">
                👤 Profile
              </Link>
            </li>
          </ul>

          {/* Carrito derecha */}
          <Link
            to="/cart"
            className="btn btn-outline-info fw-semibold d-flex align-items-center gap-2"
          >
            🛒
            <span>Total:</span>
            <span>${formatNumber(total)}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
