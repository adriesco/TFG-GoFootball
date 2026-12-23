// Prepara una base de datos vacía: crea las tablas que falten y rellena la
// clasificación si no tiene datos. No modifica nada que ya exista.
// En producción lo hace el servidor al arrancar; también se puede ejecutar a
// mano con "npm run crear-tablas".
const mysql = require("mysql2/promise");
const { db } = require("../config");
const { USERS, SESIONES, CLASIFICACION } = require("./tablas");
const equipos = require("./clasificacion.json");

async function crearTablas(con) {
  await con.query(USERS);
  await con.query(CLASIFICACION);
  const [[{ total }]] = await con.query(
    "SELECT COUNT(*) AS total FROM clasificacion_laliga"
  );
  if (total === 0) {
    await con.query(
      `INSERT INTO clasificacion_laliga
       (posicion, nombre, escudo_url, pj, g, e, p, dg, pts) VALUES ?`,
      [equipos]
    );
  }
  // La última: el servidor la busca para saber si está todo preparado.
  await con.query(SESIONES);
}

async function main() {
  const con = await mysql.createConnection(db);
  try {
    await crearTablas(con);
    console.log("Tablas preparadas.");
  } finally {
    await con.end();
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error("No se han podido preparar las tablas:", err.message || err.code);
    process.exit(1);
  });
}

module.exports = { crearTablas };
