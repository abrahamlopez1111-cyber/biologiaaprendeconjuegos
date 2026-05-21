import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

/* ─── Partículas flotantes ─── */
function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 55 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      color: Math.random() > 0.5 ? "#4ade80" : "#22d3ee",
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.globalAlpha = d.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles" />;
}

/* ─── COMPONENTE PRINCIPAL ─── */
function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="grid-bg" />
      <Particles />

      {/* Esquinas decorativas */}
      <div className="corner-tl" />
      <div className="corner-br" />

      {/* Logo superior */}
      <span className="logo">BioApp</span>

      <div className="container">

        {/* LADO IZQUIERDO - Imagen giratoria */}
        <div className="left">
          <div className="glow" />
          <div className="orbit orbit1" />
          <div className="orbit orbit2" />
          <img
            src="https://cdn-icons-png.flaticon.com/512/2913/2913465.png" 
            alt="Biología ADN"
            className="main-img"
          />
        </div>

        {/* LADO DERECHO - Contenido */}
        <div className="right home-right-col">

          <div className="badge">
            <div className="badge-dot" />
            <span>Plataforma de Biología</span>
          </div>

          <h1>
            Aprende <span>Biología</span><br />
            desde cero
          </h1>

          <p>
            Explora células, genética y ecosistemas con lecciones interactivas.
          </p>

          <div className="buttons">
            <button 
              className="primary"
              onClick={() => navigate("/login")}
            >
              EMPIEZA AHORA
            </button>

            <button 
              className="secondary"
              onClick={() => navigate("/login")}
            >
              YA TENGO CUENTA
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;