import { NavLink, Outlet } from "react-router-dom";
import Campo from "./Campo";

const PESTANAS = [
  { to: "/ligaespañola", texto: "Resultados" },
  { to: "/calendarioliga", texto: "Calendario" },
  { to: "/clasificacion", texto: "Clasificación" },
  { to: "/fichajesliga", texto: "Fichajes" },
];

export default function MarcoLiga() {
  return (
    <>
      <div className="relative overflow-hidden bg-green-950 border-b border-borde">
        <Campo className="absolute inset-0 w-full h-full" />
        <div className="contenedor relative pt-8">
          <div className="flex items-center gap-4">
            <img src="/logos/laliga.png" alt="" className="w-16 h-16 object-contain" />
            <div>
              <p className="font-titulo font-bold text-4xl sm:text-5xl leading-none">
                LaLiga
              </p>
              <p className="text-green-100/80 mt-1">Temporada 2025</p>
            </div>
          </div>
          <nav aria-label="LaLiga" className="flex sm:gap-1 mt-6 -mx-2 overflow-x-auto [scrollbar-width:none]">
            {PESTANAS.map(({ to, texto }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex-none px-2 sm:px-3 py-3 font-medium border-b-4 transition-colors ${
                    isActive
                      ? "border-verde text-white"
                      : "border-transparent text-green-100/80 hover:text-white"
                  }`
                }
              >
                {texto}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
      <div className="contenedor py-8 sm:py-10">
        <Outlet />
      </div>
    </>
  );
}
