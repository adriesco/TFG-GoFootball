import { useEffect, useState } from "react";

const ZONAS = [
  { desde: 1, hasta: 4, texto: "Champions League", color: "bg-blue-400" },
  { desde: 5, hasta: 6, texto: "Europa League", color: "bg-orange-400" },
  { desde: 7, hasta: 7, texto: "Conference League", color: "bg-verde" },
  { desde: 18, hasta: 20, texto: "Descenso", color: "bg-red-400" },
];
const zonaDe = (pos) => ZONAS.find((z) => pos >= z.desde && pos <= z.hasta);

const COLUMNAS = [
  { campo: "pj", titulo: "PJ", largo: "Partidos jugados" },
  { campo: "g", titulo: "G", largo: "Ganados", ancha: true },
  { campo: "e", titulo: "E", largo: "Empatados", ancha: true },
  { campo: "p", titulo: "P", largo: "Perdidos", ancha: true },
  { campo: "dg", titulo: "DG", largo: "Diferencia de goles" },
];
const oculta = (c) => (c.ancha ? "hidden sm:table-cell" : "");

function Clasificacion() {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/clasificacion")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setEquipos(data.equipos);
        else setError(data.message || "Error al obtener la clasificación");
      })
      .catch(() => setError("No se ha podido cargar la clasificación"))
      .finally(() => setCargando(false));
  }, []);

  return (
    <>
      <h1 className="titulo-seccion mb-6">Clasificación</h1>

      {cargando && <p className="text-tenue">Cargando clasificación...</p>}
      {error && (
        <p role="alert" className="panel p-4 text-red-300">
          {error}. Recarga la página para intentarlo de nuevo.
        </p>
      )}

      {equipos.length > 0 && (
        <>
          <div className="panel overflow-hidden">
            <table className="w-full text-center tabular-nums">
              <thead className="text-sm text-tenue border-b border-borde">
                <tr>
                  <th scope="col" className="py-3 pl-4 pr-1 w-14 font-medium">
                    <abbr title="Posición" className="no-underline">
                      Pos.
                    </abbr>
                  </th>
                  <th scope="col" className="py-3 px-2 text-left font-medium">
                    Equipo
                  </th>
                  {COLUMNAS.map((c) => (
                    <th
                      key={c.campo}
                      scope="col"
                      className={`py-3 px-2 w-12 font-medium ${oculta(c)}`}
                    >
                      <abbr title={c.largo} className="no-underline">
                        {c.titulo}
                      </abbr>
                    </th>
                  ))}
                  <th scope="col" className="py-3 pl-2 pr-4 w-16 font-medium">
                    Pts
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borde/60">
                {equipos.map((eq) => {
                  const zona = zonaDe(eq.posicion);
                  return (
                    <tr key={eq.posicion} className="hover:bg-realce">
                      <td className="py-2.5 pl-4 pr-1">
                        <span className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 flex-none rounded-full ${zona?.color ?? ""}`}
                          />
                          {eq.posicion}
                        </span>
                      </td>
                      <th scope="row" className="py-2.5 px-2 text-left font-medium">
                        <span className="flex items-center gap-3">
                          <img
                            src={eq.escudo_url}
                            alt=""
                            className="w-7 h-7 flex-none object-contain"
                          />
                          {eq.nombre}
                        </span>
                      </th>
                      {COLUMNAS.map((c) => (
                        <td key={c.campo} className={`py-2.5 px-2 text-tenue ${oculta(c)}`}>
                          {c.campo === "dg" && eq.dg > 0 ? `+${eq.dg}` : eq[c.campo]}
                        </td>
                      ))}
                      <td className="py-2.5 pl-2 pr-4 font-titulo font-bold text-2xl leading-none">
                        {eq.pts}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-tenue">
            {ZONAS.map((z) => (
              <li key={z.texto} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${z.color}`} />
                {z.texto}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

export default Clasificacion;
