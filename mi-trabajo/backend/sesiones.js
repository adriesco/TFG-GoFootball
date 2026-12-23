const crypto = require("crypto");
const { enProduccion } = require("./config");

const DURACION_MS = 7 * 24 * 60 * 60 * 1000;
// El prefijo __Host- obliga al navegador a exigir HTTPS y a no compartir la
// cookie con otros subdominios.
const NOMBRE_COOKIE = enProduccion ? "__Host-gf_sesion" : "gf_sesion";
const OPCIONES_COOKIE = {
  httpOnly: true,
  secure: enProduccion,
  sameSite: "lax",
  path: "/",
};

// En la base de datos solo se guarda el hash del token: si alguien la leyera,
// no podría usar las sesiones abiertas.
const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

function leerToken(req) {
  for (const parte of (req.headers.cookie || "").split(";")) {
    const i = parte.indexOf("=");
    if (i > 0 && parte.slice(0, i).trim() === NOMBRE_COOKIE) {
      const token = parte.slice(i + 1).trim();
      return /^[\w-]{43}$/.test(token) ? token : null;
    }
  }
  return null;
}

async function crearSesion(db, res, userId) {
  const token = crypto.randomBytes(32).toString("base64url");
  await db.execute("DELETE FROM sesiones WHERE expira <= UTC_TIMESTAMP()");
  await db.execute(
    `INSERT INTO sesiones (token_hash, user_id, expira)
     VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ? SECOND)`,
    [hashToken(token), userId, String(DURACION_MS / 1000)]
  );
  res.cookie(NOMBRE_COOKIE, token, { ...OPCIONES_COOKIE, maxAge: DURACION_MS });
}

async function cerrarSesion(db, req, res) {
  const token = leerToken(req);
  if (token) {
    await db.execute("DELETE FROM sesiones WHERE token_hash = ?", [
      hashToken(token),
    ]);
  }
  res.clearCookie(NOMBRE_COOKIE, OPCIONES_COOKIE);
}

// Deja en req.user al usuario de la sesión, o responde 401.
const requiereSesion = (db) => async (req, res, next) => {
  const token = leerToken(req);
  if (token) {
    const [filas] = await db.execute(
      `SELECT u.id, u.nombre, u.usuario, u.email, u.avatar
       FROM sesiones s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expira > UTC_TIMESTAMP()`,
      [hashToken(token)]
    );
    if (filas.length === 1) {
      req.user = filas[0];
      return next();
    }
  }
  res.status(401).json({ success: false, message: "Tienes que iniciar sesión" });
};

module.exports = { crearSesion, cerrarSesion, requiereSesion };
