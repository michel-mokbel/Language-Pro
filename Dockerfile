# syntax=docker/dockerfile:1
FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG NEXT_PUBLIC_URL
ARG NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_URL=$NEXT_PUBLIC_URL NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=$NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
# Nonfunctional build-only placeholders satisfy constructors. Real credentials are runtime secrets.
RUN test -n "$NEXT_PUBLIC_URL" && test -n "$NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY" && \
    DATABASE_URL='postgresql://build:build@invalid.example.invalid/build?sslmode=require' \
    STRIPE_SECRET_KEY='sk_test_build_only_not_a_credential' \
    STRIPE_WEBHOOK_SECRET='whsec_build_only_not_a_credential' \
    npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=8080 NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 8080
CMD ["node", "server.js"]
