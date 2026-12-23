// La sesión real está en una cookie que JavaScript no puede leer. Aquí solo se
// guardan el nombre y el avatar, para pintarlos rápido en la cabecera.
export function recordarUsuario(user) {
  localStorage.setItem("nombreUsuario", user.nombre || user.usuario);
  localStorage.setItem("avatarSeleccionado", user.avatar || "/default.avif");
}

export function olvidarUsuario() {
  ["usuario", "username", "email", "nombre", "nombreUsuario", "avatarSeleccionado"].forEach(
    (clave) => localStorage.removeItem(clave)
  );
}

export async function cerrarSesion() {
  olvidarUsuario();
  await fetch("/api/logout", { method: "POST" });
}
