import { useState } from "react";
import Modal from "./Modal";
import Partido from "./Partido";
import { resultados } from "../datos/liga";

const etiqueta = (p) => (p.destacado ? "Destacado" : p.derbi ? "Derbi" : null);

function pierde(p) {
  if (p.goles_local === p.goles_visitante) return null;
  return p.goles_local < p.goles_visitante ? "local" : "visitante";
}

function LigaEspañola() {
  const [partido, setPartido] = useState(null);

  return (
    <>
      <h1 className="titulo-seccion">Resultados de la última jornada</h1>
      <p className="text-tenue mt-2 mb-6">
        Jornada {resultados[0].jornada}. Pulsa un partido para ver los goles.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resultados.map((p) => (
          <Partido
            key={p.id}
            local={{ nombre: p.local_nombre, escudo: p.local_escudo }}
            visitante={{ nombre: p.visitante_nombre, escudo: p.visitante_escudo }}
            centro={`${p.goles_local} - ${p.goles_visitante}`}
            pierde={pierde(p)}
            etiqueta={etiqueta(p)}
            pie={`Finalizado, ${new Date(`${p.fecha}T12:00`).toLocaleDateString(
              "es-ES",
              { day: "numeric", month: "long" }
            )}`}
            onClick={() => setPartido(p)}
          />
        ))}
      </div>

      {partido && (
        <Modal
          titulo={`${partido.local_nombre} ${partido.goles_local} - ${partido.goles_visitante} ${partido.visitante_nombre}`}
          onCerrar={() => setPartido(null)}
        >
          {partido.goles.length > 0 ? (
            <ul className="divide-y divide-borde">
              {[...partido.goles]
                .sort((a, b) => a.minuto - b.minuto)
                .map((gol) => (
                  <li
                    key={`${gol.jugador}-${gol.minuto}`}
                    className="flex items-baseline gap-3 py-2.5"
                  >
                    <span className="font-titulo font-bold text-xl text-verde w-10 tabular-nums">
                      {gol.minuto}′
                    </span>
                    <span className="flex-1 font-medium">{gol.jugador}</span>
                    <span className="text-sm text-tenue">{gol.equipo}</span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="text-tenue">Partido sin goles.</p>
          )}
        </Modal>
      )}
    </>
  );
}

export default LigaEspañola;
