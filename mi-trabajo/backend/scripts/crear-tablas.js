// Prepara una base de datos vacía: crea las tablas que falten y rellena la
// clasificación si no tiene datos. No modifica nada que ya exista, así que se
// puede ejecutar en cada despliegue.
const mysql = require("mysql2/promise");
const { db } = require("../config");
const { USERS, SESIONES, CLASIFICACION } = require("./tablas");
const equipos = require("./clasificacion.json");

async function main() {
  const con = await mysql.createConnection(db);
  try {
    for (const tabla of [USERS, SESIONES, CLASIFICACION]) await con.query(tabla);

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
    console.log("Tablas preparadas.");
  } finally {
    await con.end();
  }
}

main().catch((err) => {
  console.error("No se han podido preparar las tablas:", err.message || err.code);
  process.exit(1);
});
