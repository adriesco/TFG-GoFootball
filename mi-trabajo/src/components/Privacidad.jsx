import TextoLegal from "./TextoLegal";

function PoliticaPrivacidad() {
  return (
    <TextoLegal titulo="Política de privacidad">
      <p>
        En GoFootball, protegemos tu
        información personal y respetamos tu privacidad.
      </p>

      <h2>1. Datos que Recopilamos</h2>
      <ul>
        <li>Nombre y correo electrónico al registrarte.</li>
        <li>Datos de navegación para mejorar la experiencia.</li>
      </ul>

      <h2>2. Uso de la Información</h2>
      <ul>
        <li>Gestionar el acceso y uso de la plataforma.</li>
        <li>Mejorar nuestros servicios y seguridad.</li>
      </ul>

      <h2>3. Seguridad</h2>
      <p>
        Tomamos medidas para proteger tu información, pero ninguna
        plataforma es 100% segura.
      </p>

      <h2>4. Tus Derechos</h2>
      <ul>
        <li>Acceder, modificar o eliminar tu información.</li>
        <li>Configurar el uso de cookies en tu navegador.</li>
      </ul>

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

export default PoliticaPrivacidad;
