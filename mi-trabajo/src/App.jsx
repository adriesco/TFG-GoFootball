import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Marco from "./components/Marco";
import MarcoLiga from "./components/MarcoLiga";
import Home from "./components/Home";
import Registro from "./components/Registro";
import IniciarSesion from "./components/IniciarSesion";
import MainHome from "./components/MainHome";
import EditarPerfil from "./components/EditarPerfil";
import Premium from "./components/Premium";
import LigaEspañola from "./components/LigaEspañola";
import CalendarioLiga from "./components/CalendarioLiga";
import Clasificacion from "./components/Clasificacion";
import FichajesLiga from "./components/FichajesLiga";
import Privacidad from "./components/Privacidad";
import TerminosCondiciones from "./components/TerminosCondiciones";
import PreguntasFrecuentes from "./components/PreguntasFrecuentes";
import NoEncontrada from "./components/NoEncontrada";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/iniciarsesion" element={<IniciarSesion />} />

        <Route element={<Marco />}>
          <Route path="/mainhome" element={<MainHome />} />
          <Route path="/editarperfil" element={<EditarPerfil />} />
          <Route path="/premium" element={<Premium />} />
          <Route element={<MarcoLiga />}>
            <Route path="/ligaespañola" element={<LigaEspañola />} />
            <Route path="/calendarioliga" element={<CalendarioLiga />} />
            <Route path="/clasificacion" element={<Clasificacion />} />
            <Route path="/fichajesliga" element={<FichajesLiga />} />
          </Route>
          <Route path="/politicaprivacidad" element={<Privacidad />} />
          <Route path="/terminoscondiciones" element={<TerminosCondiciones />} />
          <Route path="/preguntasfrecuentes" element={<PreguntasFrecuentes />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
