import { useContext, useEffect, useState } from "react";
import { UserContext } from "../UserContext";

const Profile = () => {
  const { getProfile, logout } = useContext(UserContext);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await getProfile();
      setUser(data);
    };

    fetchProfile();
  }, []);

  if (!user) {
    return <p className="text-center mt-5">Cargando perfil...</p>;
  }

  return (
    <main className="container my-5">
      <div className="card shadow-lg mx-auto" style={{ maxWidth: "600px" }}>
        <div className="card-body text-center">
          <h4 className="mb-3">Perfil</h4>

          <p className="fw-bold">{user.email}</p>

          <button
            className="btn btn-outline-danger mt-3"
            onClick={logout}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </main>
  );
};

export default Profile;
