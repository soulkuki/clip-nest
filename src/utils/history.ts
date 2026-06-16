import type { ParseResult } from "@/types/parse";

const HISTORY_KEY = "clip_nest_history";
const CURRENT_KEY = "clip_nest_current_result";
const MAX_HISTORY = 30;

export function getHistory(): ParseResult[] {
  return uni.getStorageSync(HISTORY_KEY) || [];
}

export function saveCurrentResult(result: ParseResult) {
  uni.setStorageSync(CURRENT_KEY, result);
}

export function getCurrentResult(): ParseResult | null {
  return uni.getStorageSync(CURRENT_KEY) || null;
}

export function findHistory(id: string): ParseResult | null {
  return getHistory().find((item) => item.id === id) || null;
}

export function saveHistory(result: ParseResult) {
  const next = [
    result,
    ...getHistory().filter((item) => item.sourceUrl !== result.sourceUrl),
  ].slice(0, MAX_HISTORY);
  uni.setStorageSync(HISTORY_KEY, next);
}

export function clearHistory() {
  uni.removeStorageSync(HISTORY_KEY);
}

