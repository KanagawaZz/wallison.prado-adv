# Landing page Wallison Prado Advocacia: build estático com Vite, servido por Nginx sem root.

# ---- 1) Build ------------------------------------------------------------------
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Lidas pelo Vite durante o build (vêm do docker-compose.yml, que as recebe da aba
# Environment do Dokploy). O .env do repositório não entra na imagem (.dockerignore).
# VITE_SITE_URL é obrigatória: sem ela o build para com erro (vite.config.js).
# VITE_SMT_* vazias deixam o monitoramento de tráfego desativado.
ARG VITE_SITE_URL
ARG VITE_SMT_URL
ARG VITE_SMT_SITE_KEY
RUN npm run build

# ---- 2) Servidor ---------------------------------------------------------------
# Nginx estável, rodando sem root e escutando na porta 8080
FROM nginxinc/nginx-unprivileged:1.30-alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
