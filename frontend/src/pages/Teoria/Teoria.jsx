import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import "./Teoria.css";

const API_CONTENIDO =
  "http://localhost:8011";

const API_PROCESO =
  "http://localhost:8011";


function Teoria() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [pasos, setPasos] =
    useState([]);

  const [
    pasoActual,
    setPasoActual,
  ] = useState(0);

  const [
    seleccion,
    setSeleccion,
  ] = useState(null);

  const [
    feedback,
    setFeedback,
  ] = useState(null);

  const [
    bloqueado,
    setBloqueado,
  ] = useState(false);

  const [
    preguntasFalladas,
    setPreguntasFalladas,
  ] = useState([]);

  const [
    vidas,
    setVidas,
  ] = useState(3);

  const [
    notificacion,
    setNotificacion
  ] = useState("");



  // =========================
  // TOAST
  // =========================
  const mostrarNotificacion =
    (mensaje) => {

      setNotificacion(
        mensaje
      );

      setTimeout(() => {

        setNotificacion(
          ""
        );

      }, 2500);

    };



  // =========================
  // USER
  // =========================
  const obtenerUsuario = () => {

    try {

      const userData =
        localStorage.getItem(
          "user"
        );

      if (!userData) {
        return null;
      }

      return JSON.parse(
        userData
      );

    } catch {

      return null;

    }

  };



  // =========================
  // SHUFFLE
  // =========================
  const mezclarOpciones =
    (array) => {

      if (!Array.isArray(array)) {
        return [];
      }

      const nuevo =
        [...array];

      for (
        let i =
          nuevo.length - 1;
        i > 0;
        i--
      ) {

        const j =
          Math.floor(
            Math.random() *
            (i + 1)
          );

        [
          nuevo[i],
          nuevo[j],
        ] = [
          nuevo[j],
          nuevo[i],
        ];

      }

      return nuevo;

    };



  // =========================
  // LOAD
  // =========================
  useEffect(() => {

    const user =
      obtenerUsuario();

    if (!user?.id) {

      navigate(
        "/login"
      );

      return;

    }

    cargarContenido();

  }, [id]);



  const cargarContenido =
    async () => {

      try {

        const res =
          await fetch(
            `${API_CONTENIDO}/ejercicios/${id}`
          );

        const data =
          await res.json();

        const mezclado =
          data.map(
            (paso) => ({
              ...paso,
              opciones:
                mezclarOpciones(
                  paso.opciones
                ),
            })
          );

        setPasos(
          mezclado
        );

      } catch (error) {

        console.error(
          error
        );

      }

    };



  // =========================
  // SAVE
  // =========================
  const guardarProgreso =
    async () => {

      try {

        const user =
          obtenerUsuario();

        if (!user?.id) {
          return false;
        }

        const res =
          await fetch(
            `${API_PROCESO}/progreso`,
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body:
                JSON.stringify({
                  usuario_id:
                    Number(user.id),

                  tema_id:
                    Number(id),

                  tipo:
                    "teoria",
                }),
            }
          );

        return res.ok;

      } catch {

        return false;

      }

    };



  const paso =
    pasos[
      pasoActual
    ];



  // =========================
  // ANSWER
  // =========================
  const seleccionar =
    (op, index) => {

      if (bloqueado) {
        return;
      }

      setSeleccion(
        index
      );

      setBloqueado(
        true
      );

      if (
        op.correcta
      ) {

        setFeedback(
          "correcto"
        );

      } else {

        setFeedback(
          "incorrecto"
        );

        setVidas(
          (prev) =>
            prev - 1
        );

        setPreguntasFalladas(
          (prev) => {

            const yaExiste =
              prev.some(
                (p) =>
                  p.id ===
                  paso.id
              );

            if (yaExiste) {
              return prev;
            }

            return [
              ...prev,
              paso,
            ];

          }
        );

      }

      setTimeout(
        () => {
          siguiente();
        },
        900
      );

    };



  // =========================
  // NEXT
  // =========================
  const siguiente =
    async () => {

      // SIN VIDAS
      if (vidas <= 0) {

        mostrarNotificacion(
          "💔 Te quedaste sin vidas"
        );

        setPasoActual(0);
        setSeleccion(null);
        setFeedback(null);
        setBloqueado(false);
        setPreguntasFalladas([]);
        setVidas(3);

        cargarContenido();

        return;

      }


      // SIGUIENTE
      if (
        pasoActual <
        pasos.length - 1
      ) {

        setPasoActual(
          (prev) =>
            prev + 1
        );

        setSeleccion(null);
        setFeedback(null);
        setBloqueado(false);

        return;

      }


      // REPETIR ERRORES
      if (
        preguntasFalladas.length > 0
      ) {

        mostrarNotificacion(
          "🔁 Repetirás las que fallaste"
        );

        const repeticion =
          preguntasFalladas.map(
            (paso) => ({
              ...paso,
              opciones:
                mezclarOpciones(
                  paso.opciones
                ),
            })
          );

        setPasos(
          repeticion
        );

        setPasoActual(0);
        setPreguntasFalladas([]);
        setSeleccion(null);
        setFeedback(null);
        setBloqueado(false);

        return;

      }


      // COMPLETADO
      const ok =
        await guardarProgreso();

      if (ok) {

        mostrarNotificacion(
          "🎉 Teoría completada"
        );

        setTimeout(
          () => {

            navigate(
              "/dashboard",
              {
                state: {
                  temaId:
                    Number(id),
                },
              }
            );

          },
          1800
        );

      } else {

        mostrarNotificacion(
          "❌ Error guardando progreso"
        );

      }

    };



  if (!paso) {

    return (
      <p className="loading">
        Cargando...
      </p>
    );

  }



  return (

    <div className="teoria-wrapper">


      {
        notificacion &&
        (
          <div className="toast">

            {notificacion}

          </div>
        )
      }


      <button
        className="btn-volver"
        onClick={() =>
          navigate(
            "/dashboard",
            {
              state: {
                temaId:
                  Number(id),
              },
            }
          )
        }
      >
        ← Volver
      </button>


      <div className="teoria-container">

        <div className="vidas-box">

          {"❤️".repeat(
            vidas
          )}

          {"🖤".repeat(
            3 - vidas
          )}

        </div>


        <h2 className="progreso-texto">

          Teoría{" "}
          {
            pasoActual + 1
          }
          /
          {
            pasos.length
          }

        </h2>


        <h3 className="titulo">
          {paso.titulo}
        </h3>

        <p className="contenido">
          {paso.contenido}
        </p>

        <h4 className="pregunta">
          {paso.pregunta}
        </h4>


        <div className="opciones">

          {paso.opciones.map(
            (op, i) => (

              <button
                key={i}
                disabled={bloqueado}
                className={`opcion ${
                  seleccion === i
                    ? feedback
                    : ""
                }`}
                onClick={() =>
                  seleccionar(
                    op,
                    i
                  )
                }
              >

                {op.texto}

              </button>

            )
          )}

        </div>


        {feedback && (

          <div
            className={`feedback-box ${feedback}`}
          >

            {
              feedback ===
              "correcto"
                ? "🎉 Correcto"
                : "❌ Incorrecto"
            }

          </div>

        )}


        <div className="barra">

          <div
            className="barra-progreso"
            style={{
              width: `${
                (
                  (
                    pasoActual + 1
                  ) /
                  pasos.length
                ) * 100
              }%`,
            }}
          />

        </div>

      </div>

    </div>

  );

}

export default Teoria;