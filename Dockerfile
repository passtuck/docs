FROM node:24-alpine AS build
WORKDIR /docs
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /docs/src/.vuepress/dist /usr/share/nginx/html
ENV PORT=8080 \
    NGINX_ENVSUBST_FILTER="^PORT$"
EXPOSE 8080
