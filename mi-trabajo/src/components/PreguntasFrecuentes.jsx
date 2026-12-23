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
        Si olvidaste tu contraseña, puedes hacer clic en «¿Olvidaste tu
        contraseña?» en la página de inicio de sesión y seguir las
        instrucciones para restablecerla.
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
        Sí, si deseas eliminar tu cuenta, contáctanos a través del correo de
        soporte y gestionaremos tu solicitud.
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
