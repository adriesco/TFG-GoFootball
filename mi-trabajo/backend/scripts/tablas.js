const USERS = `CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  usuario VARCHAR(50),
  email VARCHAR(100) NOT NULL,
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  avatar VARCHAR(255) DEFAULT '/default.avif',
  UNIQUE KEY email (email),
  UNIQUE KEY uq_users_usuario (usuario)
)`;

const SESIONES = `CREATE TABLE IF NOT EXISTS sesiones (
  token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  user_id INT NOT NULL,
  expira DATETIME NOT NULL,
  INDEX idx_sesiones_expira (expira),
  CONSTRAINT fk_sesiones_user FOREIGN KEY (user_id)
    REFERENCES users (id) ON DELETE CASCADE
)`;

const CLASIFICACION = `CREATE TABLE IF NOT EXISTS clasificacion_laliga (
  id INT AUTO_INCREMENT PRIMARY KEY,
  posicion INT NOT NULL,
  nombre VARCHAR(100),
  escudo_url VARCHAR(255),
  pj INT, g INT, e INT, p INT, dg INT, pts INT
)`;

module.exports = { USERS, SESIONES, CLASIFICACION };
