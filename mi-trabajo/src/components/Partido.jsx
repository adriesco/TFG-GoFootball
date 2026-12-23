function Equipo({ nombre, escudo, apagado }) {
  return (
    <span className="flex flex-col items-center gap-2 text-center">
      <img src={escudo} alt="" className="w-12 h-12 object-contain" />
      <span className={`font-medium leading-tight ${apagado ? "text-tenue" : ""}`}>
        {nombre}
      </span>
    </span>
  );
}

// Tarjeta de un partido. En el centro va el marcador o la hora.
export default function Partido({
  local,
  visitante,
  centro,
  etiqueta,
  pie,
  pierde,
  onClick,
}) {
  const contenido = (
    <>
      <span className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 w-full">
        <Equipo {...local} apagado={pierde === "local"} />
        <span className="font-titulo font-bold text-4xl tabular-nums">{centro}</span>
        <Equipo {...visitante} apagado={pierde === "visitante"} />
      </span>
      <span className="flex items-center justify-between gap-2 w-full mt-4 pt-3 border-t border-borde text-sm text-tenue">
        <span>{pie}</span>
        {etiqueta && (
          <span
            className={`font-semibold ${
              etiqueta === "Derbi" ? "text-red-300" : "text-yellow-300"
            }`}
          >
            {etiqueta}
          </span>
        )}
      </span>
    </>
  );

  return onClick ? (
    <button type="button" onClick={onClick} className="panel-pulsable p-4 w-full">
      {contenido}
    </button>
  ) : (
    <div className="panel p-4">{contenido}</div>
  );
}
