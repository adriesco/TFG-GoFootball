import { useState } from "react";
import Modal from "./Modal";
import Partido from "./Partido";
import { calendario } from "../datos/liga";

const etiqueta = (p) => (p.destacado ? "Destacado" : p.derbi ? "Derbi" : null);

// "08/05/25" -> "jueves, 8 de mayo"
function diaLargo(fecha) {
  const [dia, mes, ano] = fecha.split("/").map(Number);
  return new Date(2000 + ano, mes - 1, dia).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

const dias = [...new Set(calendario.map((p) => p.fecha))].map((fecha) => ({
  fecha,
  partidos: calendario.filter((p) => p.fecha === fecha),
}));

function CalendarioLiga() {
  const [partido, setPartido] = useState(null);

  return (
    <>
      <h1 className="titulo-seccion">Próximos partidos</h1>
      <p className="text-tenue mt-2">
        Jornada {calendario[0].jornada}. Pulsa un partido para ver los detalles.
      </p>

      {dias.map(({ fecha, partidos }) => (
        <section key={fecha} className="mt-8">
          <h2 className="text-2xl mb-3 first-letter:uppercase">{diaLargo(fecha)}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partidos.map((p) => (
              <Partido
                key={p.local.nombre}
                local={p.local}
                visitante={p.visitante}
                centro={p.hora}
                etiqueta={etiqueta(p)}
                pie={p.tv}
                onClick={() => setPartido(p)}
              />
            ))}
          </div>
        </section>
      ))}

      {partido && (
        <Modal
          titulo={`${partido.local.nombre} - ${partido.visitante.nombre}`}
          onCerrar={() => setPartido(null)}
        >
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
            {[
              ["Fecha", `${diaLargo(partido.fecha)}, ${partido.hora}`],
              ["Televisión", partido.tv],
              ["Estadio", partido.estadio],
              ["Árbitro", partido.arbitro],
              ["Temperatura", partido.temperatura],
            ].map(([dato, valor]) => (
              <div key={dato} className="contents">
                <dt className="text-tenue">{dato}</dt>
                <dd className="font-medium first-letter:uppercase">{valor}</dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}
    </>
  );
}

export default CalendarioLiga;
