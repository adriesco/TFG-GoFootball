import TextoLegal from "./TextoLegal";

function TerminosCondiciones() {
  return (
    <TextoLegal titulo="Términos y condiciones" fecha="1 de abril de 2025">
      <p>
        Bienvenido a GoFootball. Al
        utilizar nuestra plataforma, aceptas los siguientes términos y
        condiciones.
      </p>

      <h2>1. Uso de la Plataforma</h2>
      <ul>
        <li>Debes ser mayor de 13 años para registrarte.</li>
        <li>
          No puedes usar nuestra plataforma para actividades ilegales.
        </li>
      </ul>

      <h2>2. Registro y Seguridad</h2>
      <ul>
        <li>Es tu responsabilidad mantener segura tu cuenta.</li>
        <li>No compartas tu contraseña con terceros.</li>
      </ul>

      <h2>3. Propiedad Intelectual</h2>
      <p>
        Todo el contenido de{" "}
        GoFootball (logos, textos,
        imágenes) está protegido y no puede ser copiado sin permiso.
      </p>

      <h2>4. Modificaciones</h2>
      <p>
        Nos reservamos el derecho de actualizar estos términos en cualquier
        momento.
      </p>

      <p className="mt-8">
        Para más información, contáctanos en{" "}
        <a
          href="mailto:correo@gofootball.com">
          correo@gofootball.com
        </a>
        .
      </p>
    </TextoLegal>
  );
}

export default TerminosCondiciones;
