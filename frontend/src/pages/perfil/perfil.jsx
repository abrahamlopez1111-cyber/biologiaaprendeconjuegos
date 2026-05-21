import {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  obtenerPerfil,
  actualizarPerfil,
  crearPerfil
} from "../../services/usuarioService";

import "./perfil.css";


// ==========================
// AVATARES DISPONIBLES
// ==========================
const AVATARES = [

  "/src/assets/avatares/hombre1.png",
  "/src/assets/avatares/hombre2.png",
  "/src/assets/avatares/hombre3.png",

  "/src/assets/avatares/mujer1.png",
  "/src/assets/avatares/mujer2.png",
  "/src/assets/avatares/mujer3.png"

];


function Perfil() {

  const navigate =
    useNavigate();

  const [perfil, setPerfil] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [guardando, setGuardando] =
    useState(false);

  const [notificacion, setNotificacion] =
    useState("");


  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );


  // ==========================
  // CARGAR PERFIL
  // ==========================
  useEffect(() => {

    if (!user?.id) {

      navigate("/login");

      return;

    }

    cargarPerfil();

  }, []);



  const cargarPerfil =
    async () => {

      try {

        let data;

        try {

          data =
            await obtenerPerfil(
              user.id
            );

        } catch {

          data =
            await crearPerfil({

              usuario_id:
                user.id,

              avatar:
                ""

            });

        }


        setPerfil({

          ...data,

          nombre:
            user.nombre || "",

          correo:
            user.email || ""

        });

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };



  // ==========================
  // INPUTS
  // ==========================
  const handleChange =
    (e) => {

      setPerfil({

        ...perfil,

        [e.target.name]:
          e.target.value

      });

    };



  // ==========================
  // AVATAR
  // ==========================
  const seleccionarAvatar =
    (avatar) => {

      setPerfil({

        ...perfil,

        avatar

      });

    };



  // ==========================
  // NOTIFICACION
  // ==========================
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



  // ==========================
  // GUARDAR
  // ==========================
  const guardarCambios =
    async () => {

      try {

        setGuardando(true);


        // Guardar avatar
        await actualizarPerfil(
          user.id,
          {
            avatar:
              perfil.avatar
          }
        );


        // Guardar nombre en auth
        const res =
          await fetch(

            `http://localhost:8011/auth/usuarios/${user.id}`,

            {
              method: "PUT",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body: JSON.stringify({

                nombre:
                  perfil.nombre

              })

            }

          );


        const userActualizado =
          await res.json();


        // actualizar localStorage
        const nuevoUser = {

          ...user,

          nombre:
            userActualizado.nombre

        };


        localStorage.setItem(

          "user",

          JSON.stringify(
            nuevoUser
          )

        );


        setPerfil({

          ...perfil,

          nombre:
            userActualizado.nombre

        });


        mostrarNotificacion(
          "Perfil actualizado"
        );

      } catch (error) {

        console.error(error);

        mostrarNotificacion(
          "Error al guardar"
        );

      } finally {

        setGuardando(false);

      }

    };



  if (
    loading ||
    !perfil
  ) {

    return (
      <p className="loading">
        Cargando perfil...
      </p>
    );

  }



  return (

    <div className="perfil-page">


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



      <div className="perfil-card">


        {
          perfil.avatar
          ? (
            <img
              src={perfil.avatar}
              alt="avatar"
              className="perfil-avatar"
            />
          )
          : (
            <div className="avatar-default">
              👤
            </div>
          )
        }



        {/* NOMBRE */}
        <input
          type="text"
          name="nombre"
          value={
            perfil.nombre
          }
          onChange={
            handleChange
          }
          className="perfil-input"
        />


        {/* CORREO SOLO VISUAL */}
        <div className="correo-box">

          {perfil.correo}

        </div>



        {/* AVATARES */}
        <h3 className="avatar-title">
          Selecciona tu avatar
        </h3>


        <div className="avatar-selector">

          {
            AVATARES.map(
              (avatar, index) => (

                <img

                  key={index}

                  src={avatar}

                  alt="avatar"

                  className={
                    perfil.avatar === avatar
                    ? "avatar-option activo"
                    : "avatar-option"
                  }

                  onClick={() =>
                    seleccionarAvatar(
                      avatar
                    )
                  }

                />

              )
            )
          }

        </div>



        <button
          className="btn-guardar"
          onClick={
            guardarCambios
          }
          disabled={
            guardando
          }
        >

          {
            guardando
              ? "Guardando..."
              : "Guardar cambios"
          }

        </button>

      </div>

    </div>

  );

}


export default Perfil;