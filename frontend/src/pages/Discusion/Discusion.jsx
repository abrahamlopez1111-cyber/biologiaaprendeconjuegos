import {
  useEffect,
  useState,
  useRef
} from "react";

import avatarAna from "../../assets/avatares/ana.png";
import avatarLuis from "../../assets/avatares/luis.png";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import "./Discusion.css";


const API =
  "http://localhost:8011";


function Discusion() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const chatRef =
    useRef(null);


  const [pasos, setPasos] =
    useState([]);

  const [pasoActual, setPasoActual] =
    useState(0);

  const [mensajeActual, setMensajeActual] =
    useState(1);

  const [mostrarPregunta, setMostrarPregunta] =
    useState(false);

  const [seleccion, setSeleccion] =
    useState(null);

  const [feedback, setFeedback] =
    useState(null);

  const [bloqueado, setBloqueado] =
    useState(false);

  const [preguntasFalladas, setPreguntasFalladas] =
    useState([]);

  const [vidas, setVidas] =
    useState(3);

  const [notificacion, setNotificacion] =
    useState("");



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
  // USUARIO
  // =========================
  const obtenerUsuario = () => {

    try {

      return JSON.parse(
        localStorage.getItem("user")
      );

    } catch {

      return null;

    }

  };



  // =========================
  // AUTO SCROLL
  // =========================
  useEffect(() => {

    if (chatRef.current) {

      chatRef.current.scrollTop =
        chatRef.current.scrollHeight;

    }

  }, [mensajeActual]);



  // =========================
  // CARGA
  // =========================
  useEffect(() => {

    const user =
      obtenerUsuario();

    if (!user?.id) {

      navigate("/login");

      return;

    }

    cargarContenido();

  }, [id]);



  const cargarContenido =
    async () => {

      try {

        const res =
          await fetch(
            `${API}/ejercicios/${id}?tipo=discusion`
          );

        const data =
          await res.json();

        setPasos(
          Array.isArray(data)
            ? data
            : []
        );

      } catch (error) {

        console.error(error);

        setPasos([]);

      }

    };



  const paso =
    pasos[
      pasoActual
    ];



  // =========================
  // MENSAJES
  // =========================
  const obtenerMensajes =
    () => {

      if (!paso?.contenido)
        return [];

      try {

        let contenido =
          paso.contenido;

        if (
          typeof contenido ===
          "string"
        ) {

          contenido =
            JSON.parse(
              contenido
            );

          if (
            typeof contenido ===
            "string"
          ) {

            contenido =
              JSON.parse(
                contenido
              );

          }

        }

        return Array.isArray(
          contenido
        )
          ? contenido
          : [];

      } catch {

        return [];

      }

    };



  const mensajes =
    obtenerMensajes();



  // =========================
  // GUARDAR
  // =========================
  const guardarProgreso =
    async () => {

      try {

        const user =
          obtenerUsuario();

        const res =
          await fetch(
            `${API}/progreso`,
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body:
                JSON.stringify({
                  usuario_id:
                    user.id,

                  tema_id:
                    Number(id),

                  tipo:
                    "discusion"
                })
            }
          );

        return res.ok;

      } catch {

        return false;

      }

    };



  // =========================
  // RESET
  // =========================
  const resetUI =
    () => {

      setMostrarPregunta(false);

      setSeleccion(null);

      setFeedback(null);

      setBloqueado(false);

      setMensajeActual(1);

    };



  // =========================
  // SIGUIENTE
  // =========================
  const siguientePaso =
    async () => {

      if (vidas <= 0) {

        mostrarNotificacion(
          "💔 Te quedaste sin vidas"
        );

        setPasoActual(0);

        setPreguntasFalladas([]);

        setVidas(3);

        resetUI();

        cargarContenido();

        return;

      }


      if (
        pasoActual <
        pasos.length - 1
      ) {

        setPasoActual(
          prev =>
            prev + 1
        );

        resetUI();

        return;

      }


      if (
        preguntasFalladas.length > 0
      ) {

        mostrarNotificacion(
          "🔁 Repetirás las que fallaste"
        );

        setPasos([
          ...preguntasFalladas
        ]);

        setPasoActual(0);

        setPreguntasFalladas([]);

        resetUI();

        return;

      }


      const ok =
        await guardarProgreso();

      if (ok) {

        mostrarNotificacion(
          "🎉 Discusión completada"
        );

        setTimeout(
          () => {

            navigate(
              "/dashboard",
              {
                state: {
                  temaId:
                    Number(id)
                }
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



  // =========================
  // RESPUESTA
  // =========================
  const seleccionar =
    (op, index) => {

      if (bloqueado)
        return;

      setSeleccion(index);

      setBloqueado(true);

      if (op.correcta) {

        setFeedback(
          "correcto"
        );

      } else {

        setFeedback(
          "incorrecto"
        );

        setVidas(
          prev =>
            prev - 1
        );

        setPreguntasFalladas(
          prev => {

            const existe =
              prev.some(
                item =>
                  item.id === paso.id
              );

            if (existe)
              return prev;

            return [
              ...prev,
              paso
            ];

          }
        );

      }


      setTimeout(
        () => {

          siguientePaso();

        },
        1000
      );

    };



  // =========================
  // CHAT
  // =========================
  const avanzarConversacion =
    () => {

      if (
        mensajeActual <
        mensajes.length
      ) {

        setMensajeActual(
          prev =>
            prev + 1
        );

      } else {

        setMostrarPregunta(
          true
        );

      }

    };



  if (!paso) {

    return (
      <p className="loading">
        Cargando discusión...
      </p>
    );

  }



  return (

    <div className="discusion-wrapper">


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
          navigate("/dashboard")
        }
      >
        ← Volver
      </button>


      <div className="chat-container">

        <div className="vidas-box">

          {"❤️".repeat(vidas)}

          {"🖤".repeat(
            3 - vidas
          )}

        </div>


        <div
          className="chat-box"
          ref={chatRef}
        >

          {mensajes
            .slice(
              0,
              mensajeActual
            )
            .map(
              (msg, i) => (

                <div
                  key={i}
                  className={`mensaje ${
                    msg.personaje === "Ana"
                      ? "izquierda"
                      : "derecha"
                  }`}
                >

                  <img
                    src={
                      msg.personaje === "Ana"
                        ? avatarAna
                        : avatarLuis
                    }
                    alt={msg.personaje}
                    className="avatar"
                  />

                  <div className="burbuja">

                    <strong>
                      {msg.personaje}
                    </strong>

                    <p>
                      {msg.texto}
                    </p>

                  </div>

                </div>

              )
            )}

        </div>


        {!mostrarPregunta && (

          <button
            className="btn-continuar"
            onClick={
              avanzarConversacion
            }
          >
            Continuar →
          </button>

        )}


        {mostrarPregunta && (

          <div className="pregunta-box">

            <h3>
              {paso.pregunta}
            </h3>

            {paso.opciones?.map(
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
              }%`
            }}
          />

        </div>

      </div>

    </div>

  );

}


export default Discusion;