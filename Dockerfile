FROM oven/bun:1 AS base
WORKDIR /app

# Install deps (cached layer)
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

# App source
COPY . .

ENV PORT=3000
EXPOSE 3000

# Run migrations on start, then boot the server.
# (Migrations need DATABASE_URL set at runtime.)
CMD ["sh", "-c", "bun run db:migrate && bun run start"]
