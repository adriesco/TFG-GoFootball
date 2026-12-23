import { Link } from "react-router-dom";
import TextoLegal from "./TextoLegal";

function PreguntasFrecuentes() {
  return (
    <TextoLegal titulo="Preguntas frecuentes">
      <p>
        Bienvenido a GoFootball.
        Aquí encontrarás respuestas a las preguntas más comunes sobre la
        plataforma.
      </p>

      <h2>
        1. ¿Cómo me registro en GoFootball?
      </h2>
      <p>
        Para registrarte, simplemente haz clic en el botón «Registrarse» en
        la página principal y completa el formulario con tu información.
      </p>

      <h2>
        2. ¿Es gratis usar la plataforma?
      </h2>
      <p>
        Sí, el registro y el uso básico de{" "}
        GoFootball son totalmente
        gratuitos.
      </p>

      <h2>
        3. ¿Cómo recupero mi contraseña?
      </h2>
      <p>
        Todavía no se puede recuperar una contraseña olvidada, así que te
        recomendamos guardarla en un gestor de contraseñas. Si la sabes y
        quieres cambiarla, puedes hacerlo en <Link to="/editarperfil">tu perfil</Link>.
      </p>

      <h2>
        4. ¿Cómo contacto con soporte?
      </h2>
      <p>
        Puedes escribirnos a{" "}
        <a
          href="mailto:correo@gofootball.com">
          correo@gofootball.com
        </a>
        .
      </p>

      <h2>
        5. ¿Puedo eliminar mi cuenta?
      </h2>
      <p>
        Sí. Entra en <Link to="/editarperfil">tu perfil</Link>, pulsa «Eliminar mi cuenta» y confírmalo con
        tu contraseña. Se borra al momento y no se puede deshacer.
      </p>

      <h2>
        6. ¿GoFootball tiene una aplicación móvil?
      </h2>
      <p>
        Actualmente, solo contamos con nuestra versión web, pero estamos
        trabajando en una aplicación móvil.
      </p>
    </TextoLegal>
  );
}

export default PreguntasFrecuentes;
