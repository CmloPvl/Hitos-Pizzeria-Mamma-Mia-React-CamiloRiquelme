import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserContext";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [error, setError] = useState("");

  const { register } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validaciones frontend
    if (!email || !password || !rePassword) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (password !== rePassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
      // 📝 Registro REAL
      await register(email, password);

      // ✅ Redirigir al home
      navigate("/");
    } catch (err) {
      setError(err.message || "Error al registrar usuario");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "450px" }}>
      <h2 className="mb-3">📝 Registro</h2>

      <form onSubmit={handleSubmit}>
        {error && <p className="text-danger">{error}</p>}

        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            placeholder="escribetu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Repetir contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="Repite la contraseña"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100">
          Crear cuenta
        </button>
      </form>
    </div>
  );
};

export default Register;
