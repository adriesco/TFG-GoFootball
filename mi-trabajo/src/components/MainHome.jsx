import { Link } from "react-router-dom";
import Campo from "./Campo";
import Partido from "./Partido";
import { jugadores, noticias, proximosPartidos } from "../datos/inicio";

const ANUNCIOS = [
  { img: "/ads/images.jpg", titulo: "Mercadona", texto: "Compra online" },
  { img: "/ads/adidas.jpeg", titulo: "Botines Adidas", texto: "30% de descuento" },
  { titulo: "EA Sports FC 25", texto: "Próximamente" },
  { img: "/ads/besoccer.jpeg", titulo: "FotMob App", texto: "Resultados en vivo" },
  { titulo: "Entradas de partidos", texto: "Desde 25 €" },
  { titulo: "Mejores goles", texto: "Semana 35" },
];

const [principal, ...otros] = proximosPartidos;

function EquipoPrincipal({ nombre, escudo }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <img
        src={escudo}
        alt=""
        className="w-20 h-20 sm:w-36 sm:h-36 object-contain drop-shadow-lg"
      />
      <span className="font-titulo font-bold text-2xl sm:text-4xl leading-none">
        {nombre}
      </span>
    </div>
  );
}

function MainHome() {
  return (
    <>
      <section className="relative overflow-hidden bg-green-950 border-b border-borde">
        <Campo className="absolute inset-0 w-full h-full" />
        <div className="contenedor relative py-10 sm:py-14 text-center">
          <h1 className="text-xl font-semibold text-green-100">Próximo partido</h1>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 max-w-3xl mx-auto mt-6">
            <EquipoPrincipal nombre={principal.home} escudo={principal.homeLogo} />
            <span className="font-titulo font-bold text-3xl sm:text-5xl text-green-100">
              vs
            </span>
            <EquipoPrincipal nombre={principal.away} escudo={principal.awayLogo} />
          </div>
          <p className="mt-6 text-lg font-medium">{principal.date}</p>
          <Link to="/calendarioliga" className="boton mt-6">
            Ver calendario
          </Link>
        </div>
      </section>

      <div className="contenedor py-10 sm:py-14 space-y-14">
        <section>
          <h2 className="titulo-seccion mb-5">Más partidos</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {otros.map((p) => (
              <Partido
                key={p.home}
                local={{ nombre: p.home, escudo: p.homeLogo }}
                visitante={{ nombre: p.away, escudo: p.awayLogo }}
                centro={<span className="text-2xl text-tenue">vs</span>}
                pie={p.date}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="titulo-seccion mb-5">Noticias destacadas</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {noticias.map((n) => (
              <a
                key={n.link}
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-pulsable overflow-hidden flex md:flex-col"
              >
                <img
                  src={n.img}
                  alt=""
                  className="w-28 md:w-full md:aspect-[4/3] object-cover object-top"
                />
                <div className="p-4 flex-1">
                  <h3 className="text-2xl">{n.title}</h3>
                  <p className="text-sm text-tenue mt-2">{n.date}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="titulo-seccion mb-5">Jugadores destacados</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {jugadores.map((j) => (
              <div
                key={j.name}
                className="panel overflow-hidden flex items-end justify-between sm:block bg-gradient-to-b from-panel to-green-900"
              >
                <div className="p-4">
                  <h3 className="text-3xl">{j.name}</h3>
                  <p className="text-verde font-medium mt-1">{j.stat}</p>
                </div>
                <img
                  src={j.img}
                  alt=""
                  loading="lazy"
                  className="h-36 sm:h-56 sm:mx-auto object-contain object-bottom"
                />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="titulo-seccion mb-5">Ligas</h2>
          <Link to="/ligaespañola" className="panel-pulsable flex items-center gap-5 p-5">
            <img src="/logos/laliga.png" alt="" className="w-16 h-16 object-contain" />
            <span className="flex-1">
              <span className="block font-titulo font-bold text-3xl leading-none">
                LaLiga
              </span>
              <span className="text-tenue">España</span>
            </span>
            <span className="hidden sm:block font-semibold text-verde">
              Ver resultados y clasificación
            </span>
          </Link>
        </section>

        <section aria-labelledby="publicidad">
          <h2 id="publicidad" className="font-sans text-sm font-medium text-tenue mb-3">
            Publicidad
          </h2>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {ANUNCIOS.map((a) => (
              <li key={a.titulo} className="panel flex items-center gap-3 p-3">
                {a.img && (
                  <img
                    src={a.img}
                    alt=""
                    loading="lazy"
                    className="w-12 h-12 rounded-lg object-contain bg-white"
                  />
                )}
                <span className="text-sm leading-tight">
                  <span className="block font-semibold">{a.titulo}</span>
                  <span className="text-tenue">{a.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-green-900">
        <div className="contenedor py-10 sm:flex items-center justify-between gap-6">
          <div>
            <h2 className="titulo-seccion">Estamos preparando la app</h2>
            <p className="text-green-100 mt-2">
              Noticias en tiempo real y alertas de partidos en tu móvil.
            </p>
          </div>
          <p className="mt-4 sm:mt-0 font-semibold text-green-100">
            Próximamente en App Store y Google Play
          </p>
        </div>
      </section>
    </>
  );
}

export default MainHome;
