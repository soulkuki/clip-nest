import type { PlatformAdapter } from "../types.js";
import { fetchPageText } from "../utils/http.js";
import { deepFindStrings, extractJsonScript } from "../utils/html.js";
import { normalizeHost } from "../utils/url.js";
import { resultFromOpenGraph } from "./common.js";

export const xiaohongshuAdapter: PlatformAdapter = {
  platform: "xiaohongshu",

  canHandle(url) {
    const host = normalizeHost(url);
    return host.includes("xiaohongshu.com") || host.includes("xhslink.com");
  },

  async parse(url) {
    const { html } = await fetchPageText(url);
    const nextData = extractJsonScript(html, "__NEXT_DATA__");
    const stateUrls = deepFindStrings(
      nextData || tryExtractInitialState(html),
      (text) => /^https?:\/\//i.test(text) && /(xhscdn|sns-webpic|sns-video|xhs)/i.test(text),
      40,
    );

    const videoHints = stateUrls.filter((item) => /video|mp4/i.test(item));
    const imageHints = stateUrls.filter((item) => !/video|mp4/i.test(item));

    return resultFromOpenGraph(html, "小红书", {
      imageHints,
      videoHints,
    });
  },
};

function tryExtractInitialState(html: string) {
  const raw =
    html.match(/window\.__INITIAL_STATE__\s*=\s*({[\s\S]*?})\s*;<\/script>/i)?.[1] ||
    html.match(/window\.__INITIAL_STATE__\s*=\s*({[\s\S]*?})\s*<\/script>/i)?.[1];
  if (!raw) return undefined;

  try {
    return JSON.parse(raw.replace(/undefined/g, "null"));
  } catch {
    return undefined;
  }
}
