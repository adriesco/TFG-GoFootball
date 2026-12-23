import { useEffect, useRef } from "react";

// <dialog> ya se cierra con Escape y mantiene el foco dentro.
export default function Modal({ titulo, onCerrar, textoCerrar = "Cerrar", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialogo = ref.current;
    dialogo.showModal();
    return () => dialogo.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="titulo-modal"
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      onClick={(e) => e.target === ref.current && onCerrar()}
      className="panel p-0 w-[calc(100%-2rem)] max-w-md text-white backdrop:bg-black/70"
    >
      <div className="p-6">
        <h2 id="titulo-modal" className="text-3xl mb-5">
          {titulo}
        </h2>
        {children}
        <button type="button" onClick={onCerrar} className="boton w-full mt-6">
          {textoCerrar}
        </button>
      </div>
    </dialog>
  );
}
