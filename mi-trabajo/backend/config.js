const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const enProduccion = process.env.NODE_ENV === "production";

function obligatoria(nombre) {
  const valor = process.env[nombre];
  if (!valor) {
    throw new Error(
      `Falta la variable ${nombre}. Copia backend/.env.example como backend/.env y rellénala.`
    );
  }
  return valor;
}

// Dirección pública de la web, sin barra final. Solo se aceptan cambios
// (login, perfil...) que vengan de esta dirección.
const appOrigin = new URL(
  enProduccion
    ? obligatoria("APP_ORIGIN")
    : process.env.APP_ORIGIN || "http://localhost:5173"
).origin;

if (enProduccion && !appOrigin.startsWith("https://")) {
  throw new Error("En producción APP_ORIGIN tiene que empezar por https://");
}

const saltosProxy = Number(process.env.TRUST_PROXY || 0);
if (!Number.isInteger(saltosProxy) || saltosProxy < 0) {
  throw new Error("TRUST_PROXY tiene que ser un número entero (0, 1, 2...)");
}

const dbHost = process.env.DB_HOST || "localhost";
const dbEnEsteEquipo = ["localhost", "127.0.0.1", "::1"].includes(dbHost);

module.exports = {
  enProduccion,
  appOrigin,
  saltosProxy,
  puerto: Number(process.env.PORT || 5000),
  db: {
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: obligatoria("DB_USER"),
    password: obligatoria("DB_PASSWORD"),
    database: process.env.DB_NAME || "gofootball",
    // Con DB_SSL=true la conexión va cifrada y se comprueba el certificado.
    ssl: process.env.DB_SSL === "true" ? {} : undefined,
    // Sin cifrado, MySQL 8 pide su clave pública al conectar. Solo es seguro
    // aceptarla si la base de datos está en este mismo equipo.
    allowPublicKeyRetrieval: dbEnEsteEquipo,
  },
};
