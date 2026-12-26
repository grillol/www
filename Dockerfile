# luigigrillo.com — build del sito e immagine nginx che lo serve.
# Fase 1: build con Node (Astro 7 richiede Node 22.23.4 o superiore)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

# Fase 2: solo i file statici, serviti da nginx
FROM nginx:1.29-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
