import { HttpError } from "./errors.js";

const URL_PATTERN = /https?:\/\/[^\s"'<>]+/i;

export function extractFirstUrl(input: string) {
  const match = input.trim().match(URL_PATTERN);
  return match?.[0]?.replace(/[，。；;、\])}]+$/, "") || "";
}

export function parseInputUrl(input: string) {
  const extracted = extractFirstUrl(input);
  if (!extracted) {
    throw new HttpError("请输入有效链接", 400);
  }

  try {
    return new URL(extracted);
  } catch {
    throw new HttpError("链接格式不正确", 400);
  }
}

export function normalizeHost(url: URL) {
  return url.hostname.toLowerCase().replace(/^www\./, "");
}

export function sameUrlOrigin(a: string, b: string) {
  try {
    return new URL(a).origin === new URL(b).origin;
  } catch {
    return false;
  }
}
