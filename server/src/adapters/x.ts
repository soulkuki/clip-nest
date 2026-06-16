import type { PlatformAdapter } from "../types.js";
import { fetchPageText } from "../utils/http.js";
import { normalizeHost } from "../utils/url.js";
import { resultFromOpenGraph } from "./common.js";

export const xAdapter: PlatformAdapter = {
  platform: "x",

  canHandle(url) {
    const host = normalizeHost(url);
    return host === "x.com" || host === "twitter.com" || host.endsWith(".twitter.com");
  },

  async parse(url) {
    const { html } = await fetchPageText(url);
    const imageHints = Array.from(
      html.matchAll(/https?:\\?\/\\?\/pbs\.twimg\.com\/media\/[^"'<>\\]+/gi),
    ).map((match) => match[0].replace(/\\\//g, "/"));
    const videoHints = Array.from(
      html.matchAll(/https?:\\?\/\\?\/video\.twimg\.com\/[^"'<>\\]+/gi),
    ).map((match) => match[0].replace(/\\\//g, "/"));

    return resultFromOpenGraph(html, "X", {
      imageHints,
      videoHints,
    });
  },
};
