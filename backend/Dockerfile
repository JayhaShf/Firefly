FROM node:24-alpine

WORKDIR /app

ARG NPM_REGISTRY=https://registry.npmjs.org
COPY package.json pnpm-lock.yaml ./
RUN corepack enable \
    && corepack prepare pnpm@12.23.0 --activate \
    && pnpm config set registry "$NPM_REGISTRY" \
    && pnpm install --frozen-lockfile --prod

COPY src ./src
COPY public ./public

RUN mkdir -p /data \
    && chown -R node:node /app /data
VOLUME ["/data"]
EXPOSE 8787

ENV NODE_ENV=production
USER node
CMD ["node", "src/server.js"]
