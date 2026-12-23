import { useState } from "react";
import Modal from "./Modal";

const VENTAJAS = [
  {
    titulo: "Estadísticas avanzadas",
    texto:
      "Consulta datos detallados de partidos, rendimiento de jugadores y comparativas exclusivas de cada jornada.",
  },
  {
    titulo: "Fichajes en tiempo real",
    texto:
      "Accede antes que nadie a rumores, fichajes confirmados y movimientos del mercado por liga.",
  },
  {
    titulo: "Sin publicidad",
    texto:
      "Disfruta de GoFootball sin anuncios y con una navegación más rápida y limpia.",
  },
];

export default function Premium() {
  const [mostrarModal, setMostrarModal] = useState(false);

  return (
    <div className="contenedor py-10 sm:py-16 grid lg:grid-cols-[3fr_2fr] gap-10 items-start">
      <div>
        <h1 className="text-5xl sm:text-6xl">GoFootball Premium</h1>
        <p className="text-lg text-tenue mt-4 max-w-xl">
          Accede a estadísticas avanzadas, fichajes exclusivos y una experiencia sin
          límites.
        </p>
        <ul className="mt-8 divide-y divide-borde border-y border-borde">
          {VENTAJAS.map((v) => (
            <li key={v.titulo} className="py-5">
              <h2 className="text-2xl text-yellow-300">{v.titulo}</h2>
              <p className="text-tenue mt-2 max-w-xl">{v.texto}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl bg-yellow-400 text-fondo p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-3xl">Suscripción Premium</h2>
        <p className="mt-6">
          <span className="font-titulo font-bold text-7xl leading-none">4,99 €</span>
          <span className="font-medium"> al mes</span>
        </p>
        <button
          type="button"
          onClick={() => setMostrarModal(true)}
          className="boton w-full mt-6 bg-fondo text-white hover:bg-realce"
        >
          Simular pago Premium
        </button>
        <p className="mt-4 text-sm font-medium">
          Esto es una demostración: no se cobra nada ni se piden datos de pago.
        </p>
      </div>

      {mostrarModal && (
        <Modal
          titulo="¡Felicidades!"
          textoCerrar="Empezar a disfrutar"
          onCerrar={() => setMostrarModal(false)}
        >
          <p className="text-tenue">
            Ya perteneces a la sección Premium de GoFootball. Disfruta de estadísticas
            avanzadas, fichajes exclusivos y una experiencia sin límites.
          </p>
        </Modal>
      )}
    </div>
  );
}
