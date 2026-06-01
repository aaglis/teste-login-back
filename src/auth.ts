import { betterAuth } from "better-auth";
import { Pool } from "pg";

// Backend connects to DB through the full database URL in env (DATABASE_URL).
// e.g. postgres://user:password@host:5432/dbname
export const authOptions = {
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  // Login + cadastro (email/senha).
  emailAndPassword: {
    enabled: true,
  },
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:3333",
  secret: process.env.BETTER_AUTH_SECRET,
  // Frontend origin allowed to talk to this API.
  trustedOrigins: [process.env.FRONTEND_URL ?? "http://localhost:5173"],
};

export const auth = betterAuth(authOptions);
