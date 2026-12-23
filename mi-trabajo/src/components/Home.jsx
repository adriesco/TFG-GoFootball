import { Link } from "react-router-dom";
import Campo from "./Campo";
import Footer from "./Footer";
import Marca from "./Marca";

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="relative flex-1 flex flex-col overflow-hidden bg-green-950">
        <Campo className="absolute inset-0 w-full h-full" />

        <div className="contenedor relative flex items-center justify-between h-20">
          <Marca to="/" />
          <Link to="/mainhome" className="py-3 font-medium text-green-100 hover:text-white">
            Entrar sin cuenta
          </Link>
        </div>

        <div className="contenedor relative flex-1 grid lg:grid-cols-[5fr_6fr] gap-8 items-center">
          <div className="pt-6 lg:pb-16">
            <h1 className="text-5xl sm:text-7xl">Toda LaLiga, jornada a jornada</h1>
            <p className="text-lg text-green-100 mt-5 max-w-md">
              Resultados, calendario, clasificación y fichajes en un solo sitio.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/registro" className="boton px-7">
                Registrarse
              </Link>
              <Link
                to="/iniciarsesion"
                className="boton-secundario px-7 border-green-100/40 hover:bg-green-900"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>

          <div className="self-end flex justify-center items-end" aria-hidden="true">
            <img
              src="/jugadores/jude.png"
              alt=""
              className="w-2/5 max-w-72 -mr-[12%] brightness-75"
            />
            <img
              src="/jugadores/lamine.png"
              alt=""
              className="relative z-10 w-1/2 max-w-sm"
            />
            <img
              src="/jugadores/vinicius.png"
              alt=""
              className="w-2/5 max-w-72 -ml-[12%] brightness-75"
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
