import type { FastifyInstance } from "fastify";
import { getAdapter } from "../adapters/index.js";
import type { AdapterParseResult, ParseApiResponse } from "../types.js";
import { HttpError, toErrorMessage } from "../utils/errors.js";
import { resolveFinalUrl } from "../utils/http.js";
import { parseInputUrl } from "../utils/url.js";
import { registerMediaUrl } from "../services/media-store.js";

interface ParseBody {
  url?: string;
}

export async function registerParseRoutes(app: FastifyInstance) {
  app.post<{ Body: ParseBody }>("/api/parse", async (request, reply) => {
    try {
      const inputUrl = parseInputUrl(request.body?.url || "");
      const finalUrl = await resolveFinalUrl(inputUrl);
      const adapter = getAdapter(finalUrl);
      const parsed = await adapter.parse(finalUrl);
      return proxyMediaUrls(parsed, request.protocol, request.hostname, finalUrl.toString());
    } catch (error) {
      const statusCode = error instanceof HttpError ? error.statusCode : 500;
      return reply.status(statusCode).send({
        error: toErrorMessage(error),
      });
    }
  });
}

function proxyMediaUrls(
  parsed: AdapterParseResult,
  protocol: string,
  hostname: string,
  referer: string,
): ParseApiResponse {
  const baseUrl = `${protocol}://${hostname}`;
  const toProxyUrl = (url: string) => {
    const id = registerMediaUrl(url, referer);
    return `${baseUrl}/api/media/${id}`;
  };

  return {
    ...parsed,
    coverUrl: toProxyUrl(parsed.coverUrl),
    videoUrl: parsed.videoUrl ? toProxyUrl(parsed.videoUrl) : undefined,
    images: parsed.images?.map(toProxyUrl) || [],
  };
}
