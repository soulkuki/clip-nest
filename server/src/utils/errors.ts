export class HttpError extends Error {
  constructor(
    message: string,
    public readonly statusCode = 400,
  ) {
    super(message);
  }
}

export function toErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "解析失败，请稍后重试";
}
