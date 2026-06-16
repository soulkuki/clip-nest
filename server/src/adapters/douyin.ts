import type { PlatformAdapter } from "../types.js";
import { fetchPageText } from "../utils/http.js";
import { deepFindStrings, extractMeta } from "../utils/html.js";
import { normalizeHost } from "../utils/url.js";
import { resultFromOpenGraph } from "./common.js";

export const douyinAdapter: PlatformAdapter = {
  platform: "douyin",

  canHandle(url) {
    const host = normalizeHost(url);
    return host.includes("douyin.com") || host.includes("iesdouyin.com");
  },

  async parse(url) {
    const { html } = await fetchPageText(url);
    const videoHints = Array.from(
      html.matchAll(/https?:\\?\/\\?\/[^"'<>\\]+(?:playwm|play|video)[^"'<>\\]+/gi),
    ).map((match) => match[0].replace(/\\\//g, "/"));

    const jsonHints = deepFindStrings(
      tryParseKnownState(html),
      (text) => /^https?:\/\//i.test(text) && /(douyin|byteimg|bytecdn|amemv|video)/i.test(text),
      30,
    );

    const result = resultFromOpenGraph(html, "抖音", {
      imageHints: jsonHints.filter((item) => /image|img|jpeg|jpg|png|webp|byteimg/i.test(item)),
      videoHints: [...videoHints, ...jsonHints].filter((item) => /video|play|mp4|douyin/i.test(item)),
    });

    return {
      ...result,
      title: result.title || extractMeta(html, "og:title") || "抖音作品",
    };
  },
};

function tryParseKnownState(html: string) {
  const candidates = [
    html.match(/<script[^>]+id=["']RENDER_DATA["'][^>]*>([\s\S]*?)<\/script>/i)?.[1],
    html.match(/window\._ROUTER_DATA\s*=\s*({[\s\S]*?})\s*<\/script>/i)?.[1],
  ].filter(Boolean);

  for (const candidate of candidates) {
    try {
      return JSON.parse(decodeURIComponent(candidate as string));
    } catch {
      try {
        return JSON.parse(candidate as string);
      } catch {
        // Continue trying other state blocks.
      }
    }
  }

  return undefined;
}
