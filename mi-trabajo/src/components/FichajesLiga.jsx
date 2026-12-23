import { fichajes } from "../datos/liga";

function FichajesLiga() {
  return (
    <>
      <h1 className="titulo-seccion">Últimos fichajes</h1>
      <p className="text-tenue mt-2 mb-6">Mercado de verano, temporada 2025</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {fichajes.map((f) => {
          const esFichaje = f.tipo === "FICHAJE CONFIRMADO";
          return (
            <article key={f.nombre} className="panel overflow-hidden flex flex-col">
              <div className="relative h-52 bg-gradient-to-b from-realce to-green-900">
                <img
                  src={f.imagenJugador}
                  alt=""
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-48 max-w-none object-contain"
                />
                <img
                  src={f.escudoDestino}
                  alt={f.equipoDestino}
                  className="absolute top-3 right-3 w-12 h-12 object-contain"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between gap-2 text-sm">
                  <span
                    className={`font-semibold ${
                      esFichaje ? "text-yellow-300" : "text-blue-300"
                    }`}
                  >
                    {esFichaje ? "Fichaje confirmado" : "Contrato renovado"}
                  </span>
                  <span className="text-tenue">{f.fecha}</span>
                </div>
                <h2 className="text-3xl mt-2">{f.nombre}</h2>
                <p className="text-tenue mt-1">{f.posicion}</p>
                <div className="flex items-end justify-between gap-3 mt-auto pt-4">
                  <p className="font-medium">
                    {esFichaje ? `${f.equipoOrigen} → ${f.equipoDestino}` : f.detalle}
                  </p>
                  {f.coste && (
                    <p className="font-titulo font-bold text-2xl leading-none text-verde whitespace-nowrap">
                      {f.coste}
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default FichajesLiga;
