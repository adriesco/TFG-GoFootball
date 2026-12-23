const AVATARES = new Set([
  "/default.avif",
  "/avatar/hombre.png",
  "/avatar/mujer.png",
  "/avatar/futbolista.png",
  "/avatar/chicafut.png",
  "/avatar/bombero.png",
  "/avatar/mono.png",
]);

class ErrorValidacion extends Error {}

function texto(valor, campo, max) {
  // Exigir texto es importante: un objeto en lugar de texto podría alterar
  // la consulta a la base de datos.
  if (typeof valor !== "string") throw new ErrorValidacion(`Falta ${campo}`);
  const limpio = valor.trim();
  if (!limpio) throw new ErrorValidacion(`Falta ${campo}`);
  if (limpio.length > max || /[\p{Cc}<>]/u.test(limpio)) {
    throw new ErrorValidacion(`El campo ${campo} no es válido`);
  }
  return limpio;
}

const nombre = (v) => texto(v, "nombre", 50);
const usuario = (v) => texto(v, "nombre de usuario", 50);

function email(v) {
  const limpio = texto(v, "email", 100);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(limpio)) {
    throw new ErrorValidacion("El correo electrónico no es válido");
  }
  return limpio;
}

function passwordNueva(v) {
  if (typeof v !== "string" || v.length < 8) {
    throw new ErrorValidacion("La contraseña debe tener al menos 8 caracteres");
  }
  // bcrypt ignora todo lo que pase de 72 bytes.
  if (Buffer.byteLength(v) > 72) {
    throw new ErrorValidacion("La contraseña es demasiado larga");
  }
  return v;
}

function passwordActual(v) {
  if (typeof v !== "string" || !v || v.length > 200) {
    throw new ErrorValidacion("Falta la contraseña");
  }
  return v;
}

function avatar(v) {
  if (!AVATARES.has(v)) throw new ErrorValidacion("El avatar no es válido");
  return v;
}

module.exports = {
  ErrorValidacion,
  nombre,
  usuario,
  email,
  passwordNueva,
  passwordActual,
  avatar,
};
