// La sesión real está en una cookie que JavaScript no puede leer. Aquí solo se
// guardan el nombre y el avatar, para pintarlos rápido en la cabecera.
export const CAMBIO_USUARIO = "gofootball:usuario";

const avisar = () => window.dispatchEvent(new Event(CAMBIO_USUARIO));

export function usuarioRecordado() {
  const nombre = localStorage.getItem("nombreUsuario");
  if (!nombre) return null;
  return {
    nombre,
    avatar: localStorage.getItem("avatarSeleccionado") || "/default.avif",
  };
}

export function recordarUsuario(user) {
  localStorage.setItem("nombreUsuario", user.nombre || user.usuario);
  localStorage.setItem("avatarSeleccionado", user.avatar || "/default.avif");
  avisar();
}

export function olvidarUsuario() {
  ["usuario", "username", "email", "nombre", "nombreUsuario", "avatarSeleccionado"].forEach(
    (clave) => localStorage.removeItem(clave)
  );
  avisar();
}

export async function cerrarSesion() {
  olvidarUsuario();
  await fetch("/api/logout", { method: "POST" });
}
