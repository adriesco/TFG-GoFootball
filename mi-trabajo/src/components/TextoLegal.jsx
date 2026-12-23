// Página de texto: privacidad, términos y preguntas frecuentes.
// La fecha se escribe a mano al cambiar el contenido.
export default function TextoLegal({ titulo, fecha, children }) {
  return (
    <article
      className="contenedor max-w-3xl py-10 sm:py-14 text-lg leading-relaxed text-green-50/90
        [&_h2]:text-2xl [&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-2
        [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-verde [&_a]:underline"
    >
      <h1 className="text-5xl text-white mb-6">{titulo}</h1>
      {fecha && (
        <p className="text-base text-tenue -mt-3 mb-6">
          Última modificación: {fecha}
        </p>
      )}
      {children}
    </article>
  );
}
