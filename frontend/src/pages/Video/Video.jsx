import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import "./Video.css";


const API_MULTIMEDIA =
  "http://localhost:8011";

const API_PROCESO =
  "http://localhost:8011";


function Video() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();


  const [video, setVideo] =
    useState(null);

  const [preguntas, setPreguntas] =
    useState([]);

  const [preguntasFalladas, setPreguntasFalladas] =
    useState([]);

  const [pasoActual, setPasoActual] =
    useState(0);

  const [videoVisto, setVideoVisto] =
    useState(false);

  const [seleccion, setSeleccion] =
    useState(null);

  const [feedback, setFeedback] =
    useState(null);

  const [bloqueado, setBloqueado] =
    useState(false);

  const [notificacion, setNotificacion] =
    useState("");



  const mostrarNotificacion =
    (mensaje) => {

      setNotificacion(
        mensaje
      );

      setTimeout(() => {

        setNotificacion("");

      }, 2500);

    };



  useEffect(() => {

    cargarContenido();

  }, []);




  const cargarContenido =
    async () => {

      try {

        const res =
          await fetch(
            `${API_MULTIMEDIA}/videos/${id}`
          );

        const data =
          await res.json();

        setVideo(
          data.video
        );

        setPreguntas(
          data.preguntas
        );

      } catch (error) {

        console.error(
          error
        );

      }

    };



  const obtenerUsuario =
    () => {

      try {

        return JSON.parse(
          localStorage.getItem(
            "user"
          )
        );

      } catch {

        return null;

      }

    };



  const guardarProgreso =
    async () => {

      try {

        const user =
          obtenerUsuario();

        const res =
          await fetch(
            `${API_PROCESO}/progreso`,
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
                    "video"
                })
            }
          );

        return res.ok;

      } catch {

        return false;

      }

    };



  if (!video) {

    return (
      <p className="loading">
        Cargando video...
      </p>
    );

  }



  const pregunta =
    preguntas[
      pasoActual
    ];



  const resetUI =
    () => {

      setSeleccion(
        null
      );

      setFeedback(
        null
      );

      setBloqueado(
        false
      );

    };



  const siguiente =
    async () => {

      // SIGUIENTE NORMAL
      if (
        pasoActual <
        preguntas.length - 1
      ) {

        setPasoActual(
          prev =>
            prev + 1
        );

        resetUI();

        return;

      }


      // REPETIR FALLADAS
      if (
        preguntasFalladas.length > 0
      ) {

        mostrarNotificacion(
          "🔁 Ahora responderás las que fallaste"
        );

        setPreguntas([
          ...preguntasFalladas
        ]);

        setPreguntasFalladas([]);

        setPasoActual(0);

        resetUI();

        return;

      }


      // TERMINÓ TODO
      const ok =
        await guardarProgreso();

      if (ok) {

        mostrarNotificacion(
          "🎉 Video completado"
        );

        setTimeout(
          () => {

            navigate(
              "/dashboard"
            );

          },
          1800
        );

      }

    };



  const responder =
    (
      op,
      index
    ) => {

      if (bloqueado)
        return;


      setSeleccion(
        index
      );

      setBloqueado(
        true
      );


      if (op.correcta) {

        setFeedback(
          "correcto"
        );

      } else {

        setFeedback(
          "incorrecto"
        );

        setPreguntasFalladas(
          prev => {

            const existe =
              prev.some(
                item =>
                  item.id ===
                  pregunta.id
              );

            if (existe)
              return prev;

            return [
              ...prev,
              pregunta
            ];

          }
        );

      }


      setTimeout(
        () => {

          siguiente();

        },
        1000
      );

    };



  const embedUrl =
    video.youtube_url.replace(
      "https://youtu.be/",
      "https://www.youtube.com/embed/"
    );



  return (

    <div className="video-wrapper">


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
            "/dashboard"
          )
        }
      >
        ← Volver
      </button>


      <div className="video-card">


        <h2 className="video-title">

          {video.titulo}

        </h2>



        <div className="video-container">

          <iframe
            src={embedUrl}
            title={video.titulo}
            allowFullScreen
          />

        </div>



        {
          !videoVisto &&
          (
            <button
              className="btn-ver"
              onClick={() =>
                setVideoVisto(
                  true
                )
              }
            >

              Ya vi el video →

            </button>
          )
        }



        {
          videoVisto &&
          pregunta &&
          (
            <div className="preguntas-section">


              <h3 className="pregunta">

                {pregunta.pregunta}

              </h3>



              <div className="opciones">

                {
                  pregunta.opciones.map(
                    (
                      op,
                      i
                    ) => (

                      <button
                        key={i}
                        disabled={bloqueado}
                        className={`opcion ${
                          seleccion === i
                            ? feedback
                            : ""
                        }`}
                        onClick={() =>
                          responder(
                            op,
                            i
                          )
                        }
                      >

                        {op.texto}

                      </button>

                    )
                  )
                }

              </div>



              <div className="barra">

                <div
                  className="barra-progreso"
                  style={{
                    width: `${
                      (
                        (
                          pasoActual + 1
                        ) /
                        preguntas.length
                      ) * 100
                    }%`
                  }}
                />

              </div>



            </div>
          )
        }

      </div>

    </div>

  );

}

export default Video;