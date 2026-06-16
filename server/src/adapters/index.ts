import type { PlatformAdapter } from "../types.js";
import { HttpError } from "../utils/errors.js";
import { normalizeHost } from "../utils/url.js";
import { douyinAdapter } from "./douyin.js";
import { instagramAdapter } from "./instagram.js";
import { xAdapter } from "./x.js";
import { xiaohongshuAdapter } from "./xiaohongshu.js";

const adapters: PlatformAdapter[] = [
  douyinAdapter,
  xiaohongshuAdapter,
  xAdapter,
  instagramAdapter,
];

export function getAdapter(url: URL) {
  const adapter = adapters.find((item) => item.canHandle(url));
  if (!adapter) {
    throw new HttpError(`暂不支持该平台：${normalizeHost(url)}`, 400);
  }
  return adapter;
}
