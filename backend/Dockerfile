FROM node:24-alpine

WORKDIR /app

ARG NPM_REGISTRY=https://registry.npmmirror.com
COPY package.json ./
RUN npm install --omit=dev --registry="$NPM_REGISTRY"

COPY src ./src
COPY public ./public

RUN mkdir -p /data
VOLUME ["/data"]
EXPOSE 8787

ENV NODE_ENV=production
CMD ["node", "src/server.js"]
