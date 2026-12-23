import { Link } from "react-router-dom";
import TextoLegal from "./TextoLegal";

function PoliticaPrivacidad() {
  return (
    <TextoLegal titulo="Política de privacidad" fecha="23 de diciembre de 2026">
      <p>
        En GoFootball, protegemos tu
        información personal y respetamos tu privacidad.
      </p>

      <h2>1. Datos que Recopilamos</h2>
      <ul>
        <li>
          Nombre, nombre de usuario, correo electrónico y fecha de registro.
        </li>
        <li>El avatar que elijas.</li>
        <li>Tu contraseña, cifrada de forma que nadie puede leerla.</li>
        <li>
          Tu dirección IP, de forma temporal, para frenar los intentos de
          acceso abusivos.
        </li>
      </ul>

      <h2>2. Uso de la Información</h2>
      <ul>
        <li>Gestionar el acceso y uso de la plataforma.</li>
        <li>Proteger las cuentas y la web.</li>
      </ul>

      <h2>3. Seguridad</h2>
      <p>
        Tomamos medidas para proteger tu información, pero ninguna
        plataforma es 100% segura.
      </p>

      <h2>4. Tus Derechos</h2>
      <ul>
        <li>
          Consultar y modificar tus datos en <Link to="/editarperfil">tu perfil</Link>.
        </li>
        <li>
          Eliminar tu cuenta desde esa misma página. Tus datos se borran al
          momento.
        </li>
      </ul>

      <h2>5. Cookies</h2>
      <p>
        Solo usamos una cookie, necesaria para mantener tu sesión iniciada.
        Caduca a los 7 días. Tu navegador también guarda tu nombre y tu avatar
        para mostrarlos en la cabecera, y los borra al cerrar sesión.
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

export default PoliticaPrivacidad;
