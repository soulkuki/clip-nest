import cors from "@fastify/cors";
import Fastify from "fastify";
import { registerMediaRoutes } from "./routes/media.js";
import { registerParseRoutes } from "./routes/parse.js";

const app = Fastify({
  logger: true,
  bodyLimit: 1024 * 32,
});

await app.register(cors, {
  origin: process.env.CORS_ORIGIN || "*",
});

app.get("/health", async () => ({ ok: true }));
await registerParseRoutes(app);
await registerMediaRoutes(app);

const port = Number(process.env.PORT || 8787);
const host = process.env.HOST || "0.0.0.0";

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
