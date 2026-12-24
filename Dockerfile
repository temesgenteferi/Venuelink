# Container build for hosts that run containers (AletCloud and similar).
# Cloudflare Pages ignores this file; it runs `npm run build` and serves out/ itself.
#
# 1. Build the static site into out/ with Node.
# 2. Serve out/ with nginx on the port the host gives in $PORT.

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
# The nginx image fills in ${PORT} in templates when it starts. 8080 is only the fallback
# when the host does not set PORT.
ENV PORT=8080
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
