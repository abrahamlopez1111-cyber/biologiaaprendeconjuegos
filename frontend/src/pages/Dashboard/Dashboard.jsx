import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Dashboard.css";

const API_TEMAS = "http://localhost:8011/temas";
const API_PROCESO = "http://localhost:8011";

function Dashboard() {

  const [temas, setTemas] = useState([]);
  const [progreso, setProgreso] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [temaAbierto, setTemaAbierto] =
    useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // USER
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const usuarioId = user?.id || null;


  // =========================
  // CARGAR
  // =========================
  useEffect(() => {

    if (!usuarioId) {
      navigate("/login");
      return;
    }

    cargarTodo();

  }, [usuarioId]);


  // =========================
  // RECUPERAR ÚLTIMO TEMA
  // =========================
  useEffect(() => {

    if (!loading && temas.length > 0) {

      let temaGuardado =
        location.state?.temaId ||
        Number(
          localStorage.getItem(
            "ultimoTemaAbierto"
          )
        );

      if (!temaGuardado) return;

      setTemaAbierto(temaGuardado);

      setTimeout(() => {

        const el =
          document.getElementById(
            `tema-${temaGuardado}`
          );

        if (el) {

          el.scrollIntoView({
            behavior: "instant",
            block: "center"
          });

        }

      }, 100);

    }

  }, [loading, temas]);


  // =========================
  // CARGAR TEMAS + PROGRESO
  // =========================
  const cargarTodo = async () => {

    try {

      setLoading(true);
      setError("");

      // TEMAS
      const temasRes = await fetch(
        API_TEMAS
      );

      if (!temasRes.ok) {
        throw new Error(
          "No se pudieron cargar temas"
        );
      }

      const temasData =
        await temasRes.json();

      // PROGRESO
      let progresoData = [];

      try {

        const progresoRes =
          await fetch(
            `${API_PROCESO}/progreso/${usuarioId}`
          );

        if (progresoRes.ok) {

          progresoData =
            await progresoRes.json();

        }

      } catch {
        console.warn(
          "No se pudo cargar progreso"
        );
      }

      setTemas(temasData || []);
      setProgreso(
        progresoData || []
      );

    } catch (error) {

      console.error(error);

      setError(
        "Error cargando contenido"
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================
  // CERRAR SESIÓN
  // =========================
  const cerrarSesion = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "ultimoTemaAbierto"
    );

    navigate("/");

  };


  // =========================
  // COMPLETADO
  // =========================
  const completado = (
    temaId,
    tipo
  ) => {

    return progreso.some(
      (p) =>
        p.tema_id === temaId &&
        p.tipo === tipo
    );

  };


  // =========================
  // HABILITADO
  // =========================
  const estaHabilitado = (
    ejercicio,
    temaId
  ) => {

    if (
      ejercicio.tipo === "teoria"
    ) {
      return true;
    }

    if (
      ejercicio.tipo === "discusion"
    ) {
      return completado(
        temaId,
        "teoria"
      );
    }

    if (
      ejercicio.tipo === "video"
    ) {
      return completado(
        temaId,
        "discusion"
      );
    }

    return false;

  };


  // =========================
  // ABRIR TEMA
  // =========================
  const abrirTema = (
    temaId
  ) => {

    const nuevoTema =
      temaAbierto === temaId
        ? null
        : temaId;

    setTemaAbierto(
      nuevoTema
    );

    if (nuevoTema) {

      localStorage.setItem(
        "ultimoTemaAbierto",
        nuevoTema
      );

    }

  };


  // =========================
  // PROGRESO DEL TEMA
  // =========================
  const porcentajeTema = (
    temaId
  ) => {

    const total = 3;

    let hechos = 0;

    if (
      completado(
        temaId,
        "teoria"
      )
    ) hechos++;

    if (
      completado(
        temaId,
        "discusion"
      )
    ) hechos++;

    if (
      completado(
        temaId,
        "video"
      )
    ) hechos++;

    return Math.round(
      (hechos / total) * 100
    );

  };


  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-logo">

          <div className="logo-icon">
            🧬
          </div>

          <div className="logo-text">
            BioApp
          </div>

        </div>

        <button className="nav-btn active">
          Inicio
        </button>

        <button
          className="nav-btn"
          onClick={() =>
            navigate("/temas")
          }
        >
          Temas
        </button>

        <button
          className="nav-btn"
          onClick={() =>
            navigate("/progreso")
          }
        >
          Progreso
        </button>

        <button
          className="nav-btn"
          onClick={() =>
            navigate("/perfil")
          }
        >
          Perfil
        </button>

        <button
          className="sidebar-logout"
          onClick={
            cerrarSesion
          }
        >
          Cerrar sesión
        </button>

      </aside>


      {/* MAIN */}
      <div className="main-content">

        {/* RESPONSIVE */}
        <div className="top-nav">

          <div className="top-nav-menu">

            <button className="nav-btn active">
              Inicio
            </button>

            <button
              className="nav-btn"
              onClick={() =>
                navigate("/temas")
              }
            >
              Temas
            </button>

            <button
              className="nav-btn"
              onClick={() =>
                navigate("/progreso")
              }
            >
              Progreso
            </button>

            <button
              className="nav-btn"
              onClick={() =>
                navigate("/perfil")
              }
            >
              Perfil
            </button>

            <button
              className="logout-btn-mobile"
              onClick={
                cerrarSesion
              }
            >
              Salir
            </button>

          </div>

        </div>


        <h1 className="titulo">
          Aprende Biología
        </h1>


        {loading && (
          <p className="loading">
            Cargando temas...
          </p>
        )}


        {error && (
          <p className="error">
            {error}
          </p>
        )}


        {!loading &&
          temas.map(
            (tema) => (

              <div
                key={tema.id}
                id={`tema-${tema.id}`}
                className="tema-container"
              >

                {/* HEADER */}
                <div
                  className="modulo-header"
                  onClick={() =>
                    abrirTema(
                      tema.id
                    )
                  }
                >

                  <div className="modulo-badge">
                    T{tema.id}
                  </div>

                  <div className="modulo-texto">

                    <h3>
                      {tema.titulo ||
                        tema.nombre}
                    </h3>

                    {tema.descripcion && (
                      <p className="tema-desc">
                        {
                          tema.descripcion
                        }
                      </p>
                    )}

                    {/* BARRA */}
                    <div className="tema-progress">

                      <div
                        className="tema-progress-fill"
                        style={{
                          width:
                            `${porcentajeTema(
                              tema.id
                            )}%`
                        }}
                      />

                    </div>

                  </div>

                </div>


                {/* ACTIVIDADES */}
                {temaAbierto ===
                  tema.id && (

                  <div className="camino">

                    {(
                      tema.ejercicios ||
                      []
                    ).map(
                      (ej) => {

                        const completo =
                          completado(
                            tema.id,
                            ej.tipo
                          );

                        const habilitado =
                          estaHabilitado(
                            ej,
                            tema.id
                          );

                        return (

                          <div
                            key={ej.id}
                            className="nodo-container"
                          >

                            <div
                              className={`nodo
                                ${
                                  completo
                                    ? "completado"
                                    : habilitado
                                    ? "activo"
                                    : "bloqueado"
                                }
                              `}
                              onClick={() => {

                                if (
                                  !habilitado
                                ) return;

                                localStorage.setItem(
                                  "ultimoTemaAbierto",
                                  tema.id
                                );

                                navigate(
                                  `/${ej.tipo}/${ej.id}`,
                                  {
                                    state: {
                                      temaId:
                                        tema.id
                                    }
                                  }
                                );

                              }}
                            >

                              {ej.nombre}

                              <div className="nodo-tooltip">

                                {completo
                                  ? "✔ Completado"
                                  : habilitado
                                  ? "Disponible"
                                  : "Bloqueado"}

                              </div>

                            </div>

                          </div>

                        );

                      }
                    )}

                  </div>

                )}

              </div>

            )
          )}

      </div>

    </div>
  );
}

export default Dashboard;