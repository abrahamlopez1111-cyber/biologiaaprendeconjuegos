import { useLocation, useNavigate } from "react-router-dom";

function Resultado() {
  const location = useLocation();
  const navigate = useNavigate();

  const { temaId } = location.state || {};

  const continuar = () => {
    navigate("/dashboard", {
      state: { temaId }
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0f1e",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      color: "white"
    }}>
      <h1>🎉 Completado</h1>
      <p style={{ color: "#4ade80" }}>+10 XP</p>

      <button onClick={continuar}>
        Continuar
      </button>
    </div>
  );
}

export default Resultado;