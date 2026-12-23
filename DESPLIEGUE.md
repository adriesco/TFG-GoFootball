# Publicar GoFootball en Railway

1. En [railway.com](https://railway.com), crea un proyecto y añade **Database → MySQL**.
   Deja el nombre del servicio como `MySQL`.
2. En el mismo proyecto, añade **GitHub Repo** y elige `TFG-GoFootball`. No cambies la
   carpeta raíz: Railway usa el `Dockerfile` y el `railway.json` del repositorio.
   El primer despliegue fallará porque aún faltan las variables; es normal.
3. En el servicio de la web, entra en **Settings → Networking → Generate Domain**.
4. En **Variables → Raw Editor**, pega esto tal cual. No contiene claves: Railway
   rellena los valores.

   ```
   APP_ORIGIN=https://${{RAILWAY_PUBLIC_DOMAIN}}
   TRUST_PROXY=1
   CABECERA_IP=x-real-ip
   DB_HOST=${{MySQL.MYSQLHOST}}
   DB_PORT=${{MySQL.MYSQLPORT}}
   DB_NAME=${{MySQL.MYSQLDATABASE}}
   DB_USER=${{MySQL.MYSQLUSER}}
   DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
   ```

5. Pulsa **Deploy**. Las tablas y la clasificación se crean solas.

Después:

- En el servicio MySQL, **Settings → Networking**, quita el acceso público (TCP Proxy)
  si aparece activado. La web usa la red interna.
- Si pones un dominio propio, cambia `APP_ORIGIN` por `https://tudominio.com`.
- Mantén una sola réplica: los límites de intentos se cuentan en la memoria del servidor.
