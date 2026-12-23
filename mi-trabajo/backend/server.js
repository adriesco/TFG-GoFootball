const net = require("net");
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const bcrypt = require("bcryptjs");
const mysql = require("mysql2/promise");
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const config = require("./config");
const validar = require("./validacion");
const { crearTablas } = require("./scripts/crear-tablas");
const { crearSesion, cerrarSesion, requiereSesion } = require("./sesiones");

const COSTE_HASH = 12;
// Se compara contra este hash cuando el email no existe, para que la respuesta
// tarde lo mismo y no se pueda averiguar qué correos están registrados.
const HASH_FALSO = bcrypt.hashSync("no-es-una-cuenta", COSTE_HASH);

const pool = mysql.createPool({
  ...config.db,
  waitForConnections: true,
  connectionLimit: 10,
});

const app = express();
app.set("trust proxy", config.saltosProxy);

// ================== PROTECCIONES GENERALES ================== //

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        // react-toastify añade sus estilos desde el código.
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        fontSrc: ["'self'"],
        connectSrc: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: config.enProduccion ? [] : null,
      },
    },
    strictTransportSecurity: config.enProduccion
      ? { maxAge: 31536000, includeSubDomains: false }
      : false,
  })
);

// El alojamiento consulta esta ruta, sin HTTPS, para saber si la web está viva.
app.get("/salud", (req, res) => res.send("ok"));

if (config.enProduccion) {
  app.use((req, res, next) => {
    if (req.secure) return next();
    if (req.method === "GET" || req.method === "HEAD") {
      return res.redirect(308, config.appOrigin + (req.url.startsWith("/") ? req.url : "/"));
    }
    res.status(403).json({ success: false, message: "Se necesita HTTPS" });
  });
}

function ipVisitante(req) {
  const ip = config.cabeceraIp && req.get(config.cabeceraIp);
  return ipKeyGenerator(net.isIP(ip || "") ? ip : req.ip);
}

const limite = (opciones) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: ipVisitante,
    message: {
      success: false,
      message: "Demasiados intentos. Espera unos minutos y vuelve a probar.",
    },
    ...opciones,
  });

const limiteGeneral = limite({ limit: 300 });
const limiteLoginIp = limite({ limit: 10, skipSuccessfulRequests: true });
// Frena a quien prueba contraseñas de una misma cuenta desde muchas IP.
const limiteLoginCuenta = limite({
  limit: 30,
  skipSuccessfulRequests: true,
  keyGenerator: (req) =>
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase().slice(0, 100)
      : ipVisitante(req),
});
const limiteRegistro = limite({ windowMs: 60 * 60 * 1000, limit: 10 });
const limitePassword = limite({
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => String(req.user.id),
});

const api = express.Router();
app.use("/api", api);

api.use(limiteGeneral);
api.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  // Contra CSRF: los cambios solo se aceptan si vienen de nuestra propia web.
  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    req.headers.origin !== config.appOrigin
  ) {
    return res
      .status(403)
      .json({ success: false, message: "Petición no permitida" });
  }
  next();
});
api.use(express.json({ limit: "10kb" }));

// Express 4 no recoge los errores de las funciones async.
const ruta = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const conSesion = ruta(requiereSesion(pool));

// ================== RUTAS ================== //

api.post(
  "/registro",
  limiteRegistro,
  ruta(async (req, res) => {
    const nombre = validar.nombre(req.body.nombre);
    const usuario = validar.usuario(req.body.usuario);
    const email = validar.email(req.body.email);
    const password = validar.passwordNueva(req.body.password);

    await pool.execute(
      "INSERT INTO users (nombre, usuario, email, password) VALUES (?, ?, ?, ?)",
      [nombre, usuario, email, await bcrypt.hash(password, COSTE_HASH)]
    );
    res.status(201).json({ success: true });
  })
);

api.post(
  "/login",
  limiteLoginIp,
  limiteLoginCuenta,
  ruta(async (req, res) => {
    const email = validar.email(req.body.email);
    const password = validar.passwordActual(req.body.password);

    const [filas] = await pool.execute(
      "SELECT id, nombre, usuario, email, avatar, password FROM users WHERE email = ?",
      [email]
    );
    const user = filas[0];
    const correcta = await bcrypt.compare(
      password,
      user ? user.password : HASH_FALSO
    );
    if (!user || !correcta) {
      return res
        .status(401)
        .json({ success: false, message: "Email o contraseña incorrectos" });
    }

    await cerrarSesion(pool, req, res);
    await crearSesion(pool, res, user.id);
    res.json({
      success: true,
      user: {
        usuario: user.usuario,
        nombre: user.nombre,
        email: user.email,
        avatar: user.avatar,
      },
    });
  })
);

api.post(
  "/logout",
  ruta(async (req, res) => {
    await cerrarSesion(pool, req, res);
    res.json({ success: true });
  })
);

// Las rutas de perfil actúan siempre sobre el usuario de la sesión, nunca sobre
// un nombre que mande el navegador.
api.get("/perfil", conSesion, (req, res) => {
  const { nombre, usuario, email, avatar } = req.user;
  res.json({ success: true, user: { nombre, usuario, email, avatar } });
});

api.post(
  "/perfil",
  conSesion,
  ruta(async (req, res) => {
    await pool.execute(
      "UPDATE users SET nombre = ?, email = ?, usuario = ?, avatar = ? WHERE id = ?",
      [
        validar.nombre(req.body.name),
        validar.email(req.body.email),
        validar.usuario(req.body.username),
        validar.avatar(req.body.avatar),
        req.user.id,
      ]
    );
    res.json({ success: true, message: "Perfil actualizado correctamente" });
  })
);

api.post(
  "/cambiar-password",
  conSesion,
  limitePassword,
  ruta(async (req, res) => {
    const actual = validar.passwordActual(req.body.currentPassword);
    const nueva = validar.passwordNueva(req.body.newPassword);

    const [filas] = await pool.execute(
      "SELECT password FROM users WHERE id = ?",
      [req.user.id]
    );
    if (!filas[0] || !(await bcrypt.compare(actual, filas[0].password))) {
      return res
        .status(403)
        .json({ success: false, message: "Contraseña actual incorrecta" });
    }

    await pool.execute("UPDATE users SET password = ? WHERE id = ?", [
      await bcrypt.hash(nueva, COSTE_HASH),
      req.user.id,
    ]);
    // Se cierran todas las sesiones abiertas y se abre una nueva aquí.
    await pool.execute("DELETE FROM sesiones WHERE user_id = ?", [req.user.id]);
    await crearSesion(pool, res, req.user.id);
    res.json({ success: true, message: "Contraseña actualizada correctamente" });
  })
);

// Pide la contraseña para que no baste con encontrar una sesión abierta.
api.post(
  "/eliminar-cuenta",
  conSesion,
  limitePassword,
  ruta(async (req, res) => {
    const password = validar.passwordActual(req.body.password);

    const [filas] = await pool.execute(
      "SELECT password FROM users WHERE id = ?",
      [req.user.id]
    );
    if (!filas[0] || !(await bcrypt.compare(password, filas[0].password))) {
      return res
        .status(403)
        .json({ success: false, message: "Contraseña incorrecta" });
    }

    // Las sesiones del usuario se borran con él (ON DELETE CASCADE).
    await pool.execute("DELETE FROM users WHERE id = ?", [req.user.id]);
    await cerrarSesion(pool, req, res);
    res.json({ success: true, message: "Cuenta eliminada" });
  })
);

api.get(
  "/clasificacion",
  ruta(async (req, res) => {
    const [equipos] = await pool.execute(
      `SELECT posicion, nombre, escudo_url, pj, g, e, p, dg, pts
       FROM clasificacion_laliga ORDER BY posicion ASC`
    );
    res.json({ success: true, equipos });
  })
);

api.use((req, res) => {
  res.status(404).json({ success: false, message: "No encontrado" });
});

// ================== WEB ================== //

// En producción el mismo servidor entrega la web ya compilada (npm run build).
if (config.enProduccion) {
  const dist = path.join(__dirname, "..", "dist");
  app.use(express.static(dist, { dotfiles: "ignore" }));
  app.get("*", (req, res, next) => {
    // Una dirección con extensión es un archivo que no existe, no una pantalla.
    if (/\.[^/]+$/.test(req.path) || req.path.includes("/.")) return next();
    res.sendFile(path.join(dist, "index.html"));
  });
}

app.use((req, res) => res.status(404).send("No encontrado"));

// ================== ERRORES ================== //

// El detalle se queda en el servidor; al navegador solo va un mensaje general.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof validar.ErrorValidacion) {
    return res.status(400).json({ success: false, message: err.message });
  }
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      success: false,
      message: "Ese email o nombre de usuario ya está en uso",
    });
  }
  if (err.status >= 400 && err.status < 500) {
    return res
      .status(err.status)
      .json({ success: false, message: "Petición no válida" });
  }
  console.error("Error interno:", err.code || err.name, err.message);
  res.status(500).json({ success: false, message: "Error en el servidor" });
});

// ================== SERVIDOR ================== //

async function arrancar() {
  try {
    await pool.query("SELECT 1 FROM sesiones LIMIT 1");
  } catch (err) {
    if (err.code !== "ER_NO_SUCH_TABLE") throw err;
    if (!config.enProduccion) {
      throw new Error("Falta preparar la base de datos: ejecuta npm run migrar");
    }
    await crearTablas(pool);
    console.log("Base de datos nueva: tablas creadas");
  }
  app.listen(config.puerto, () => {
    console.log(`Servidor en el puerto ${config.puerto}`);
  });
}

// Al publicar una versión nueva, el alojamiento pide a la anterior que termine.
process.once("SIGTERM", () => process.exit(0));

arrancar().catch((err) => {
  console.error("No se pudo arrancar:", err.message || err.code);
  process.exit(1);
});
