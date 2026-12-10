FROM node:22-alpine AS build-stage
RUN apk add --no-cache git
WORKDIR /repo
COPY package.json package-lock.json ./
COPY shared-ui/package.json ./shared-ui/
COPY frontend/package.json ./frontend/
COPY app/package.json ./app/
RUN npm ci --workspace frontend --include-workspace-root
COPY shared-ui ./shared-ui
COPY frontend ./frontend
RUN npm run build --workspace frontend

FROM nginx:stable-alpine AS production-stage
COPY --from=build-stage /repo/frontend/dist /usr/share/nginx/html
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]