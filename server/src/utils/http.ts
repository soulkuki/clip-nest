import { fetch, ProxyAgent, type RequestInit } from "undici";
import { HttpError } from "./errors.js";

const DEFAULT_HEADERS = {
  "accept":
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
};

let proxyAgent: ProxyAgent | undefined;
let proxyAgentUrl: string | undefined;

function getProxyUrl() {
  return process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY;
}

function getProxyAgent() {
  const proxyUrl = getProxyUrl();
  if (!proxyUrl) return undefined;

  if (!proxyAgent || proxyAgentUrl !== proxyUrl) {
    proxyAgent = new ProxyAgent(proxyUrl);
    proxyAgentUrl = proxyUrl;
  }

  return proxyAgent;
}

export function fetchWithProxy(url: string | URL, init: RequestInit = {}) {
  const dispatcher = init.dispatcher || getProxyAgent();
  return fetch(url, {
    ...init,
    ...(dispatcher ? { dispatcher } : {}),
  });
}

export async function resolveFinalUrl(url: URL) {
  const response = await fetchWithProxy(url, {
    method: "GET",
    redirect: "follow",
    headers: DEFAULT_HEADERS,
  });

  if (!response.ok) {
    throw new HttpError(`链接打开失败：HTTP ${response.status}`, 502);
  }

  return new URL(response.url || url.toString());
}

export async function fetchPageText(url: URL, referer?: string) {
  const response = await fetchWithProxy(url, {
    redirect: "follow",
    headers: {
      ...DEFAULT_HEADERS,
      ...(referer ? { referer } : {}),
    },
  });

  if (!response.ok) {
    throw new HttpError(`页面获取失败：HTTP ${response.status}`, 502);
  }

  return {
    finalUrl: new URL(response.url || url.toString()),
    html: await response.text(),
  };
}

export function mediaRequestHeaders(referer?: string) {
  return {
    "user-agent": DEFAULT_HEADERS["user-agent"],
    "accept": "*/*",
    ...(referer ? { referer } : {}),
  };
}
