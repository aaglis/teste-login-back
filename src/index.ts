import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { auth } from "./auth";

const app = new Elysia()
  .use(
    cors({
      origin: process.env.FRONTEND_URL ?? "http://localhost:5173",
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    }),
  )
  // better-auth handles all /api/auth/* routes (sign-in, sign-up, session...).
  .all("/api/auth/*", ({ request }) => auth.handler(request))
  // healthcheck
  .get("/", () => ({ status: "ok" }))
  // example protected endpoint: returns the current session/user or null.
  .get("/api/me", ({ request }) =>
    auth.api.getSession({ headers: request.headers }),
  )
  .listen(Number(process.env.PORT ?? 3000));

console.log(`Backend running on http://localhost:${app.server?.port}`);
