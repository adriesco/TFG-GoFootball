// Prepara la base de datos: crea la tabla de sesiones, impide usuarios
// repetidos y convierte en hash las contraseñas guardadas tal cual.
// Se puede ejecutar varias veces. Haz una copia de seguridad antes.
//
//   npm run migrar              -> solo dice lo que haría
//   npm run migrar -- --aplicar -> lo hace
const bcrypt = require("bcryptjs");
const mysql = require("mysql2/promise");
const { db } = require("../config");

const aplicar = process.argv.includes("--aplicar");
const esHash = (p) => /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(p);

async function main() {
  const con = await mysql.createConnection(db);
  try {
    const [usuarios] = await con.query("SELECT id, password FROM users");
    const pendientes = usuarios.filter((u) => !esHash(u.password));
    const largas = pendientes.filter((u) => Buffer.byteLength(u.password) > 72);
    const [repetidos] = await con.query(
      "SELECT usuario FROM users WHERE usuario IS NOT NULL GROUP BY usuario HAVING COUNT(*) > 1"
    );
    const [indices] = await con.query(
      "SHOW INDEX FROM users WHERE Key_name = 'uq_users_usuario'"
    );

    console.log(`Cuentas: ${usuarios.length}`);
    console.log(`Contraseñas por convertir: ${pendientes.length}`);
    if (repetidos.length) {
      throw new Error(
        `Hay nombres de usuario repetidos (${repetidos.length}). Cámbialos antes de seguir.`
      );
    }
    if (largas.length) {
      throw new Error(`Hay ${largas.length} contraseñas de más de 72 bytes.`);
    }
    if (!aplicar) {
      console.log("No se ha cambiado nada. Para hacerlo: npm run migrar -- --aplicar");
      return;
    }

    await con.query(`CREATE TABLE IF NOT EXISTS sesiones (
      token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
      user_id INT NOT NULL,
      expira DATETIME NOT NULL,
      INDEX idx_sesiones_expira (expira),
      CONSTRAINT fk_sesiones_user FOREIGN KEY (user_id)
        REFERENCES users (id) ON DELETE CASCADE
    )`);
    if (!indices.length) {
      await con.query("ALTER TABLE users ADD UNIQUE KEY uq_users_usuario (usuario)");
    }

    await con.beginTransaction();
    for (const u of pendientes) {
      await con.execute("UPDATE users SET password = ? WHERE id = ? AND password = ?", [
        await bcrypt.hash(u.password, 12),
        u.id,
        u.password,
      ]);
    }
    await con.commit();
    console.log("Base de datos preparada.");
  } finally {
    await con.end();
  }
}

main().catch((err) => {
  console.error("No se ha completado:", err.message || err.code);
  process.exit(1);
});
