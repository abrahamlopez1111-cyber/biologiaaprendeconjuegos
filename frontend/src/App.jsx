import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// AUTH
import Login from "./pages/Login/Login";

// PÁGINAS PRINCIPALES
import Home from "./pages/Home/Home";
import Dashboard from "./pages/Dashboard/Dashboard";
import Temas from "./pages/Temas/Temas";
import Progreso from "./pages/Progreso/Progreso";
import Perfil from "./pages/perfil/perfil";

// ACTIVIDADES
import Teoria from "./pages/Teoria/Teoria";
import Discusion from "./pages/Discusion/Discusion";
import Video from "./pages/Video/Video";

// RESULTADO
import Resultado from "./pages/Resultado/Resultado";


// =========================
// RUTA PRIVADA
// =========================
function RutaPrivada({
  children
}) {

  const token =
    localStorage.getItem(
      "token"
    );

  return token
    ? children
    : (
      <Navigate
        to="/login"
        replace
      />
    );

}


// =========================
// RUTA PÚBLICA
// =========================
function RutaPublica({
  children
}) {

  const token =
    localStorage.getItem(
      "token"
    );

  return token
    ? (
      <Navigate
        to="/dashboard"
        replace
      />
    )
    : children;

}


// =========================
// APP
// =========================
function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={
            <Home />
          }
        />


        {/* LOGIN */}
        <Route
          path="/login"
          element={
            <RutaPublica>
              <Login />
            </RutaPublica>
          }
        />


        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <RutaPrivada>
              <Dashboard />
            </RutaPrivada>
          }
        />


        {/* TEMAS */}
        <Route
          path="/temas"
          element={
            <RutaPrivada>
              <Temas />
            </RutaPrivada>
          }
        />


        {/* PROGRESO */}
        <Route
          path="/progreso"
          element={
            <RutaPrivada>
              <Progreso />
            </RutaPrivada>
          }
        />


        {/* PERFIL */}
        <Route
          path="/perfil"
          element={
            <RutaPrivada>
              <Perfil />
            </RutaPrivada>
          }
        />


        {/* TEORÍA */}
        <Route
          path="/teoria/:id"
          element={
            <RutaPrivada>
              <Teoria />
            </RutaPrivada>
          }
        />


        {/* DISCUSIÓN */}
        <Route
          path="/discusion/:id"
          element={
            <RutaPrivada>
              <Discusion />
            </RutaPrivada>
          }
        />


        {/* VIDEO */}
        <Route
          path="/video/:id"
          element={
            <RutaPrivada>
              <Video />
            </RutaPrivada>
          }
        />


        {/* RESULTADO */}
        <Route
          path="/resultado"
          element={
            <RutaPrivada>
              <Resultado />
            </RutaPrivada>
          }
        />


        {/* RUTA DESCONOCIDA */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;