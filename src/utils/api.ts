import type { ParseApiResponse, ParseResult } from "@/types/parse";
import { API_BASE_URL, USE_MOCK_PARSE } from "./config";
import { mockParse } from "./mock";

function createResult(url: string, data: ParseApiResponse): ParseResult {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sourceUrl: url,
    type: data.type,
    platform: data.platform,
    title: data.title,
    author: data.author || { name: "未知作者" },
    coverUrl: data.coverUrl,
    videoUrl: data.videoUrl,
    images: data.images || [],
    createdAt: Date.now(),
  };
}

function requestErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;

  const candidate = error as { errMsg?: string; message?: string };
  return candidate?.errMsg || candidate?.message || "请求解析服务失败";
}

export async function parseLink(url: string): Promise<ParseResult> {
  if (USE_MOCK_PARSE) {
    return createResult(url, await mockParse(url));
  }

  if (!API_BASE_URL) {
    throw new Error("请先在 src/utils/config.ts 配置后端解析服务地址");
  }

  const response = await new Promise<UniApp.RequestSuccessCallbackResult>(
    (resolve, reject) => {
      uni.request({
        url: `${API_BASE_URL}/api/parse`,
        method: "POST",
        data: { url },
        success: resolve,
        fail: reject,
      });
    },
  ).catch((error) => {
    throw new Error(requestErrorMessage(error));
  });

  if (response.statusCode < 200 || response.statusCode >= 300) {
    const data = response.data as { error?: string } | undefined;
    throw new Error(data?.error || "解析服务暂时不可用，请稍后再试");
  }

  return createResult(url, response.data as ParseApiResponse);
}
