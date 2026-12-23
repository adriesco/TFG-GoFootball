// Página de texto: privacidad, términos y preguntas frecuentes.
export default function TextoLegal({ titulo, children }) {
  return (
    <article
      className="contenedor max-w-3xl py-10 sm:py-14 text-lg leading-relaxed text-green-50/90
        [&_h2]:text-2xl [&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-2
        [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-verde [&_a]:underline"
    >
      <h1 className="text-5xl text-white">{titulo}</h1>
      <p className="text-base text-tenue mt-3 mb-6">
        Última modificación: {new Date().toLocaleDateString("es-ES")}
      </p>
      {children}
    </article>
  );
}
