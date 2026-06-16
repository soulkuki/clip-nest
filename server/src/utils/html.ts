export function decodeHtmlEntities(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

export function stripTags(value: string) {
  return decodeHtmlEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

export function uniqueUrls(urls: Array<string | undefined>) {
  return Array.from(
    new Set(
      urls
        .filter((url): url is string => Boolean(url))
        .map((url) => decodeHtmlEntities(url.trim()))
        .filter((url) => /^https?:\/\//i.test(url)),
    ),
  );
}

export function extractMeta(html: string, property: string) {
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["'][^>]*>`,
    "i",
  );
  const reversePattern = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["'][^>]*>`,
    "i",
  );
  return decodeHtmlEntities(html.match(pattern)?.[1] || html.match(reversePattern)?.[1] || "");
}

export function extractJsonScript(html: string, id: string) {
  const pattern = new RegExp(
    `<script[^>]+id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/script>`,
    "i",
  );
  const raw = html.match(pattern)?.[1];
  if (!raw) return undefined;

  try {
    return JSON.parse(decodeHtmlEntities(raw));
  } catch {
    return undefined;
  }
}

export function deepFindStrings(value: unknown, matcher: (text: string) => boolean, limit = 20) {
  const found: string[] = [];
  const seen = new Set<unknown>();

  function walk(node: unknown) {
    if (found.length >= limit || node == null) return;

    if (typeof node === "string") {
      if (matcher(node)) found.push(node);
      return;
    }

    if (typeof node !== "object" || seen.has(node)) return;
    seen.add(node);

    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }

    for (const item of Object.values(node as Record<string, unknown>)) walk(item);
  }

  walk(value);
  return uniqueUrls(found);
}
