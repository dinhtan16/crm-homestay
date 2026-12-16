FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm build

FROM node:24-bookworm-slim AS app
WORKDIR /app
ENV NODE_ENV=production PORT=3300 HOST=0.0.0.0
COPY --from=build --chown=node:node /app/app/.output ./.output
USER node
EXPOSE 3300
CMD ["node", ".output/server/index.mjs"]

FROM node:24-bookworm-slim AS api
WORKDIR /app
ENV NODE_ENV=production PORT=3301 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/api/.next/standalone ./
COPY --from=build --chown=node:node /app/api/.next/static ./api/.next/static
USER node
EXPOSE 3301
CMD ["node", "api/server.js"]
