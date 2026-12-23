# 1. Compila la web
FROM node:22-alpine AS web
WORKDIR /app
COPY mi-trabajo/package.json mi-trabajo/package-lock.json ./
RUN npm ci
COPY mi-trabajo/ ./
RUN npm run build

# 2. Imagen final: solo el servidor y la web ya compilada
FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app/backend
COPY mi-trabajo/backend/package.json mi-trabajo/backend/package-lock.json ./
RUN npm ci --omit=dev
COPY mi-trabajo/backend/ ./
COPY --from=web /app/dist /app/dist
USER node
CMD ["node", "server.js"]
