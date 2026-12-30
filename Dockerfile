ARG NODE_VERSION=26
ARG NGINX_VERSION=stable-alpine

FROM node:${NODE_VERSION}-slim AS node-base
WORKDIR /app
RUN chown 1000:1000 /app

USER 1000:1000

COPY --chown=1000:1000 package*.json .npmrc* ./
RUN if [ -f package-lock.json ]; then \
      npm ci --legacy-peer-deps; \
    else \
      npm install --legacy-peer-deps; \
    fi

FROM node-base AS dev
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]


FROM node-base AS builder
ARG BUILD_MODE=development
ARG VITE_APP_API
ARG VITE_ADMIN_EMAIL
ARG VITE_ADMIN_WHATSAPP
ENV VITE_APP_API=${VITE_APP_API} \
    VITE_ADMIN_EMAIL=${VITE_ADMIN_EMAIL} \
    VITE_ADMIN_WHATSAPP=${VITE_ADMIN_WHATSAPP} \
    NODE_OPTIONS=--max-old-space-size=1024
COPY . .
RUN npm run build -- --mode ${BUILD_MODE}

FROM nginx:${NGINX_VERSION} AS serve
COPY docker/nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1