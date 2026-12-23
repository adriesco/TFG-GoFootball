import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Marca from "./Marca";
import {
  CAMBIO_USUARIO,
  cerrarSesion,
  olvidarUsuario,
  recordarUsuario,
  usuarioRecordado,
} from "../sesion";

const SECCIONES = [
  { to: "/mainhome", texto: "Inicio" },
  { to: "/ligaespañola", texto: "LaLiga" },
  { to: "/premium", texto: "Premium" },
];
const PAGINAS_LIGA = ["/calendarioliga", "/clasificacion", "/fichajesliga"];

export default function Cabecera() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [usuario, setUsuario] = useState(usuarioRecordado);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const actualizar = () => setUsuario(usuarioRecordado());
    window.addEventListener(CAMBIO_USUARIO, actualizar);

    fetch("/api/perfil")
      .then(async (res) => {
        if (res.status === 401) olvidarUsuario();
        else if (res.ok) recordarUsuario((await res.json()).user);
      })
      // Sin conexión se mantiene lo último recordado.
      .catch(console.error);

    return () => window.removeEventListener(CAMBIO_USUARIO, actualizar);
  }, []);

  useEffect(() => setAbierto(false), [pathname]);

  const salir = async () => {
    await cerrarSesion().catch(console.error);
    navigate("/iniciarsesion");
  };

  const claseEnlace = (to) => ({ isActive }) => {
    const activo =
      isActive ||
      (to === "/ligaespañola" && PAGINAS_LIGA.includes(pathname.toLowerCase()));
    return `flex items-center min-h-11 px-3 rounded-lg font-medium transition-colors ${
      activo ? "bg-realce text-white" : "text-tenue hover:text-white"
    }`;
  };

  const cuenta = usuario ? (
    <>
      <Link
        to="/editarperfil"
        title="Editar perfil"
        className="flex items-center gap-2 min-h-11 px-2 rounded-lg hover:bg-realce transition-colors min-w-0"
      >
        <img
          src={usuario.avatar}
          alt=""
          className="w-8 h-8 rounded-full object-cover bg-realce"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/default.avif";
          }}
        />
        <span className="font-medium truncate max-w-40">{usuario.nombre}</span>
      </Link>
      <button
        type="button"
        onClick={salir}
        className="min-h-11 px-3 rounded-lg text-tenue hover:text-white transition-colors text-left"
      >
        Cerrar sesión
      </button>
    </>
  ) : (
    <>
      <Link
        to="/iniciarsesion"
        className="flex items-center min-h-11 px-3 rounded-lg text-tenue hover:text-white transition-colors"
      >
        Iniciar sesión
      </Link>
      <Link to="/registro" className="boton">
        Registrarse
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 bg-fondo border-b border-borde">
      <div className="contenedor flex items-center gap-6 h-16">
        <Marca />

        <nav aria-label="Principal" className="hidden md:flex gap-1">
          {SECCIONES.map(({ to, texto }) => (
            <NavLink key={to} to={to} className={claseEnlace(to)}>
              {texto}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2 ml-auto">{cuenta}</div>

        <button
          type="button"
          className="md:hidden ml-auto w-11 h-11 -mr-2 grid place-items-center rounded-lg hover:bg-realce"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto(!abierto)}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d={abierto ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      {abierto && (
        <div id="menu-movil" className="md:hidden border-t border-borde">
          <div className="contenedor py-3 flex flex-col gap-1">
            {SECCIONES.map(({ to, texto }) => (
              <NavLink key={to} to={to} className={claseEnlace(to)}>
                {texto}
              </NavLink>
            ))}
            <hr className="border-borde my-2" />
            {cuenta}
          </div>
        </div>
      )}
    </header>
  );
}
