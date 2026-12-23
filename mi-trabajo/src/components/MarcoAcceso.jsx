import Campo from "./Campo";
import Footer from "./Footer";
import Marca from "./Marca";

// Fondo y tarjeta de las pantallas de acceso y registro.
export default function MarcoAcceso({ titulo, children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="relative flex-1 flex flex-col items-center justify-center px-4 py-10 bg-green-950 overflow-hidden">
        <Campo className="absolute inset-0 w-full h-full" />
        <div className="relative w-full max-w-md">
          <div className="text-center mb-6">
            <Marca to="/" />
          </div>
          <div className="panel p-6 sm:p-8">
            <h1 className="text-4xl mb-6">{titulo}</h1>
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
