import type { PlatformAdapter } from "../types.js";
import { fetchPageText } from "../utils/http.js";
import { normalizeHost } from "../utils/url.js";
import { resultFromOpenGraph } from "./common.js";

export const instagramAdapter: PlatformAdapter = {
  platform: "instagram",

  canHandle(url) {
    const host = normalizeHost(url);
    return host === "instagram.com" || host.endsWith(".instagram.com") || host === "instagr.am";
  },

  async parse(url) {
    const { html } = await fetchPageText(url);
    const imageHints = Array.from(
      html.matchAll(/https?:\\?\/\\?\/[^"'<>\\]+cdninstagram\.com[^"'<>\\]+(?:jpg|jpeg|png|webp)[^"'<>\\]*/gi),
    ).map((match) => match[0].replace(/\\\//g, "/"));
    const videoHints = Array.from(
      html.matchAll(/https?:\\?\/\\?\/[^"'<>\\]+cdninstagram\.com[^"'<>\\]+(?:mp4|video)[^"'<>\\]*/gi),
    ).map((match) => match[0].replace(/\\\//g, "/"));

    return resultFromOpenGraph(html, "Instagram", {
      imageHints,
      videoHints,
    });
  },
};
