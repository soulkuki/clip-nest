import type { AdapterParseResult } from "../types.js";
import { HttpError } from "../utils/errors.js";
import { extractMeta, stripTags, uniqueUrls } from "../utils/html.js";

export function resultFromOpenGraph(
  html: string,
  platform: string,
  options?: { imageHints?: string[]; videoHints?: string[] },
): AdapterParseResult {
  const title =
    extractMeta(html, "og:title") ||
    extractMeta(html, "twitter:title") ||
    stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");

  const description = extractMeta(html, "og:description") || extractMeta(html, "description");
  const coverUrl = extractMeta(html, "og:image") || extractMeta(html, "twitter:image");
  const videoUrl =
    extractMeta(html, "og:video") ||
    extractMeta(html, "og:video:url") ||
    extractMeta(html, "og:video:secure_url") ||
    options?.videoHints?.[0];

  const images = uniqueUrls([
    coverUrl,
    ...(options?.imageHints || []),
    ...Array.from(html.matchAll(/https?:\\?\/\\?\/[^"'<>\\]+\.(?:jpg|jpeg|png|webp)(?:\?[^"'<>\\]*)?/gi)).map(
      (match) => match[0].replace(/\\\//g, "/"),
    ),
  ]);

  if (videoUrl) {
    return {
      type: "video",
      platform,
      title: title || description || "未命名视频",
      author: { name: platform },
      coverUrl: coverUrl || images[0] || videoUrl,
      videoUrl,
      images: [],
    };
  }

  if (images.length) {
    return {
      type: "images",
      platform,
      title: title || description || "未命名图集",
      author: { name: platform },
      coverUrl: coverUrl || images[0],
      images,
    };
  }

  throw new HttpError(`${platform} 公开页面中没有找到可下载媒体`, 422);
}
