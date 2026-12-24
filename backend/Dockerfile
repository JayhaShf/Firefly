FROM node:24-alpine

WORKDIR /app

ARG NPM_REGISTRY=https://registry.npmjs.org
COPY package.json pnpm-lock.yaml ./
RUN npm config set registry "$NPM_REGISTRY" \
    && npm install -g pnpm@12.23.0 \
    && pnpm config set registry "$NPM_REGISTRY" \
    && pnpm install --frozen-lockfile --prod

COPY --chown=node:node src ./src
COPY --chown=node:node public ./public
COPY --chown=node:node docker-entrypoint.mjs ./docker-entrypoint.mjs
RUN mkdir -p /data && chown -R node:node /app /data
VOLUME ["/data"]
EXPOSE 8787

ENV NODE_ENV=production DATA_DIR=/data
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8787/healthz || exit 1

# 入口脚本启动时修正挂载目录权限，然后降权到 node（uid 1000）运行应用
ENTRYPOINT ["node", "docker-entrypoint.mjs"]
