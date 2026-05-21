import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "./login.css";

const API_AUTH = "http://localhost:8011";

function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🔥 SI YA TIENE SESIÓN → DASHBOARD
  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (token && user) {
      navigate("/dashboard");
    }
  }, [navigate]);

  // 🔐 LOGIN GOOGLE
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `${API_AUTH}/auth/google`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token: credentialResponse.credential,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.detail || "Error de autenticación"
        );
      }

      // 🔥 GUARDAR TOKEN
      localStorage.setItem(
        "token",
        data.access_token
      );

      // 🔥 GUARDAR USUARIO
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // 🚀 REDIRECCIÓN
      navigate("/dashboard");

    } catch (err) {
      setError(
        err.message || "Error de conexión"
      );
    } finally {
      setLoading(false);
    }
  };

  const goToHome = () => {
    navigate("/");
  };

  return (
    <div className="login-page">

      <div className="grid-bg" />

      <div className="login-wrapper">

        <div className="login-card">

          {/* HEADER */}
          <div className="login-header">
            <div className="logo-icon">
              🌱
            </div>

            <h2>Iniciar Sesión</h2>

            <p>
              Bienvenido a BioApp
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <p className="loading-text">
              Conectando...
            </p>
          )}

          {/* DIVIDER */}
          <div className="divider">
            <span>
              continuar con Google
            </span>
          </div>

          {/* LOGIN GOOGLE */}
          <div className="google-container">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() =>
                setError(
                  "Error al iniciar sesión con Google"
                )
              }
              theme="filled_dark"
              size="large"
              text="continue_with"
              shape="pill"
            />
          </div>

        </div>

        {/* VOLVER */}
        <button
          className="back-home-btn"
          onClick={goToHome}
        >
          ← Volver al inicio
        </button>

      </div>

    </div>
  );
}

export default Login;