import { randomUUID } from "node:crypto";

interface MediaEntry {
  url: string;
  referer?: string;
  expiresAt: number;
}

const ttlMs = Number(process.env.MEDIA_TTL_SECONDS || 900) * 1000;
const entries = new Map<string, MediaEntry>();

function cleanupExpired() {
  const now = Date.now();
  for (const [id, entry] of entries) {
    if (entry.expiresAt <= now) entries.delete(id);
  }
}

export function registerMediaUrl(url: string, referer?: string) {
  cleanupExpired();
  const id = randomUUID();
  entries.set(id, {
    url,
    referer,
    expiresAt: Date.now() + ttlMs,
  });
  return id;
}

export function getMediaEntry(id: string) {
  cleanupExpired();
  return entries.get(id);
}
