// Programmatic migration — cria/atualiza as tabelas do better-auth no Postgres.
// Usa o adapter pg direto (sem o CLI, que arrasta better-sqlite3/node-gyp).
import { getMigrations } from "better-auth/db/migration";
import { authOptions } from "./auth";

const { runMigrations } = await getMigrations(authOptions);
await runMigrations();

console.log("✓ Migrations aplicadas");
process.exit(0);
