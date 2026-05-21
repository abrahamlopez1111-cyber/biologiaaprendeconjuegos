const AUTH_API = "http://127.0.0.1:8000";
const CONTENT_API = "http://127.0.0.1:8001";

// 🔐 Login con Google (después lo implementamos)
export const loginWithGoogle = async (token) => {
  const res = await fetch(`${AUTH_API}/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ token }),
  });

  return res.json();
};

// 📚 Temas
export const getTemas = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${CONTENT_API}/temas`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};