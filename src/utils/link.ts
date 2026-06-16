const URL_PATTERN = /(https?:\/\/[^\s]+)/i;

export function extractFirstUrl(input: string) {
  const text = input.trim();
  const match = text.match(URL_PATTERN);
  return match?.[1]?.replace(/[，。；;、]+$/, "") || "";
}

export function guessPlatform(url: string) {
  const lower = url.toLowerCase();
  if (lower.includes("douyin") || lower.includes("iesdouyin")) return "抖音";
  if (lower.includes("xiaohongshu") || lower.includes("xhslink")) return "小红书";
  if (lower.includes("instagram") || lower.includes("instagr.am")) return "Instagram";
  if (lower.includes("twitter") || lower.includes("x.com")) return "X";
  if (lower.includes("kuaishou")) return "快手";
  return "未知平台";
}

