# Etapa 1: Construcción
FROM node:18 AS builder
WORKDIR /app

# Copiamos dependencias
COPY package*.json ./
RUN npm install

# Copiamos el resto del código
COPY . .

# Compilamos la app de Next.js
RUN npm run build

# Etapa 2: Producción
FROM node:18-alpine AS runner
WORKDIR /app

# Copiamos archivos necesarios desde la etapa de builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Definimos la variable de entorno de producción
ENV NODE_ENV=production
EXPOSE 3000

# Comando de arranque
CMD ["npm", "start"]
