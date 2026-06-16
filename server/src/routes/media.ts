import { Readable } from "node:stream";
import type { FastifyInstance } from "fastify";
import { getMediaEntry } from "../services/media-store.js";
import { fetchWithProxy, mediaRequestHeaders } from "../utils/http.js";

export async function registerMediaRoutes(app: FastifyInstance) {
  app.get<{ Params: { id: string } }>("/api/media/:id", async (request, reply) => {
    const entry = getMediaEntry(request.params.id);
    if (!entry) {
      return reply.status(404).send({ error: "资源已过期，请重新解析" });
    }

    const upstream = await fetchWithProxy(entry.url, {
      headers: mediaRequestHeaders(entry.referer),
      redirect: "follow",
    });

    if (!upstream.ok || !upstream.body) {
      return reply.status(502).send({ error: `资源下载失败：HTTP ${upstream.status}` });
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const contentLength = upstream.headers.get("content-length");
    const filename = request.params.id;

    reply.header("content-type", contentType);
    reply.header("content-disposition", `inline; filename="${filename}"`);
    if (contentLength) reply.header("content-length", contentLength);

    return reply.send(Readable.fromWeb(upstream.body as never));
  });
}
