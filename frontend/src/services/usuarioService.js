const API_USUARIO =
  "http://localhost:8011";


// =========================
// OBTENER PERFIL
// =========================
export const obtenerPerfil =
  async (usuarioId) => {

    const res =
      await fetch(
        `${API_USUARIO}/usuarios/${usuarioId}`
      );

    if (!res.ok) {

      throw new Error(
        "Error cargando perfil"
      );

    }

    return await res.json();

  };


// =========================
// CREAR PERFIL
// =========================
export const crearPerfil =
  async (data) => {

    const res =
      await fetch(
        `${API_USUARIO}/usuarios`,
        {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify(
            data
          )

        }
      );

    if (!res.ok) {

      throw new Error(
        "Error creando perfil"
      );

    }

    return await res.json();

  };


// =========================
// ACTUALIZAR PERFIL
// =========================
export const actualizarPerfil =
  async (
    usuarioId,
    data
  ) => {

    const res =
      await fetch(
        `${API_USUARIO}/usuarios/${usuarioId}`,
        {

          method: "PUT",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify(
            data
          )

        }
      );

    if (!res.ok) {

      throw new Error(
        "Error actualizando perfil"
      );

    }

    return await res.json();

  };