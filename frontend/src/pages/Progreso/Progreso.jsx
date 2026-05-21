import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "./Progreso.css";

const API_PROCESO =
  "http://localhost:8011";

const API_TEMAS =
  "http://localhost:8011/temas";


function Progreso() {

  const [temas, setTemas] =
    useState([]);

  const [progreso, setProgreso] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const navigate =
    useNavigate();


  const user = JSON.parse(
    localStorage.getItem(
      "user"
    ) || "{}"
  );


  // =========================
  // CARGAR DATOS
  // =========================
  useEffect(() => {

    if (!user?.id) {

      navigate("/login");

      return;

    }

    cargarDatos();

  }, []);


  const cargarDatos =
    async () => {

      try {

        const temasRes =
          await fetch(
            API_TEMAS
          );

        const temasData =
          await temasRes.json();


        const progresoRes =
          await fetch(
            `${API_PROCESO}/progreso/${user.id}`
          );

        const progresoData =
          await progresoRes.json();


        setTemas(
          temasData || []
        );

        setProgreso(
          progresoData || []
        );

      } catch (error) {

        console.error(
          "Error:",
          error
        );

      } finally {

        setLoading(false);

      }

    };


  // =========================
  // UTILIDADES
  // =========================
  const progresoTema = (
    temaId
  ) => {

    const hechos =
      progreso.filter(
        (p) =>
          p.tema_id === temaId
      ).length;

    return Math.round(
      (hechos / 3) * 100
    );

  };


  const temaActual =
    temas.find(
      (t) =>
        progresoTema(
          t.id
        ) > 0 &&
        progresoTema(
          t.id
        ) < 100
    ) ||
    temas.find(
      (t) =>
        progresoTema(
          t.id
        ) === 0
    );


  const progresoGeneral =
    temas.length > 0
      ? Math.round(
          (
            progreso.length /
            (temas.length * 3)
          ) * 100
        )
      : 0;


  const temasCompletos =
    temas.filter(
      (t) =>
        progresoTema(
          t.id
        ) === 100
    ).length;


  const siguientePaso =
    temaActual
      ? progresoTema(
          temaActual.id
        ) === 0
        ? "Teoría"
        : progresoTema(
            temaActual.id
          ) === 33
        ? "Discusión"
        : "Video"
      : "Completado";


  // =========================
  // LOADING
  // =========================
  if (loading) {

    return (
      <div className="progreso-page">
        <p>
          Cargando progreso...
        </p>
      </div>
    );

  }


  return (

    <div className="progreso-page">


      {/* VOLVER */}
      <button
        className="volver-btn"
        onClick={() =>
          navigate(
            "/dashboard"
          )
        }
      >
        ← Volver
      </button>


      {/* TITULO */}
      <h1>
        Tu progreso
      </h1>


      {/* GRAFICO CIRCULAR */}
      <div className="progress-ring-container">

        <div className="progress-ring">

          <div
            className="progress-ring-fill"
            style={{
              background: `
                conic-gradient(
                  #22c55e 0% ${progresoGeneral}%,
                  rgba(255,255,255,0.08) ${progresoGeneral}% 100%
                )
              `
            }}
          >

            <div className="progress-ring-center">

              {progresoGeneral}%

            </div>

          </div>

        </div>

      </div>


      {/* ESTADISTICAS */}
      <div className="stats-grid">

        <div className="stat-card">

          📚 Temas

          <br />

          {temasCompletos}/
          {temas.length}

        </div>


        <div className="stat-card">

          🏆 Actividades

          <br />

          {progreso.length}

        </div>


        <div className="stat-card">

          📈 General

          <br />

          {progresoGeneral}%

        </div>

      </div>


      {/* TEMA ACTUAL */}
      {temaActual && (

        <div
          className="tema-progress-card"
        >

          <h2>
            🎯 Tema actual
          </h2>


          <h3>

            {
              temaActual.titulo ||
              temaActual.nombre
            }

          </h3>


          <div className="barra">

            <div
              className="barra-fill"
              style={{
                width:
                  `${progresoTema(
                    temaActual.id
                  )}%`
              }}
            />

          </div>


          <p>

            {
              progresoTema(
                temaActual.id
              )
            }%

          </p>


          <p>

            🚀 Siguiente:

            {" "}

            {siguientePaso}

          </p>

        </div>

      )}

    </div>

  );

}

export default Progreso;