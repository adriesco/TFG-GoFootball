import { Link } from "react-router-dom";

export default function NoEncontrada() {
  return (
    <div className="contenedor py-20 text-center">
      <h1 className="text-5xl">Esta página está fuera de juego</h1>
      <p className="text-tenue mt-4">La dirección no existe o ha cambiado.</p>
      <Link to="/mainhome" className="boton mt-8">
        Volver al inicio
      </Link>
    </div>
  );
}
