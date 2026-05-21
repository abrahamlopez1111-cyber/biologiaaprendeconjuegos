import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Temas.css";

const API_TEMAS = "http://localhost:8011/temas";

function Temas() {
  const [temas, setTemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    cargarTemas();
  }, []);

  const cargarTemas = async () => {
    try {
      const res = await fetch(API_TEMAS);
      const data = await res.json();
      setTemas(data || []);
    } catch (error) {
      setError("Error cargando temas");
    } finally {
      setLoading(false);
    }
  };

  const seleccionarTema = (temaId) => {
    localStorage.setItem("ultimoTemaAbierto", temaId);
    navigate("/dashboard", { state: { temaId } });
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="temas-container">
      <h1 className="main-title">Todos los temas</h1>
      <div className="temas-grid">
        {temas.map((tema) => (
          <div 
            key={tema.id} 
            className="tema-card-wrapper" 
            onClick={() => seleccionarTema(tema.id)}
          >
            {/* CAPA 1: LA IMAGEN O ICONO DE FONDO */}
            {tema.imagen ? (
              <img src={tema.imagen} alt="" className="background-img" />
            ) : (
              <div className="background-fallback">🧬</div>
            )}

            {/* CAPA 2: EL GRADIENTE OSCURO (OVERLAY) */}
            <div className="dark-overlay"></div>

            {/* CAPA 3: EL TEXTO */}
            <div className="tema-info">
              <span className="tema-tag">TEMA {tema.id}</span>
              <h2 className="tema-title-text">{tema.nombre}</h2>
              <p className="tema-desc-text">{tema.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Temas;