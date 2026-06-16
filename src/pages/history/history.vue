<template>
  <view class="page">
    <view class="header">
      <text class="title">历史记录</text>
      <button v-if="items.length" class="clear-btn" @tap="clearAll">清空</button>
    </view>

    <view v-if="items.length" class="list">
      <view
        v-for="item in items"
        :key="item.id"
        class="record"
        @tap="openResult(item.id)"
      >
        <image class="thumb" :src="item.coverUrl" mode="aspectFill" />
        <view class="record-main">
          <text class="record-title">{{ item.title }}</text>
          <text class="record-meta">{{ item.platform }} · {{ item.type === "video" ? "视频" : "图集" }}</text>
          <text class="record-time">{{ formatTime(item.createdAt) }}</text>
        </view>
      </view>
    </view>

    <view v-else class="empty">
      <text>还没有解析记录</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { onShow } from "@dcloudio/uni-app";
import type { ParseResult } from "@/types/parse";
import { clearHistory, getHistory } from "@/utils/history";

const items = ref<ParseResult[]>([]);

onShow(() => {
  items.value = getHistory();
});

function openResult(id: string) {
  uni.navigateTo({ url: `/pages/result/result?id=${id}` });
}

function clearAll() {
  uni.showModal({
    title: "清空历史",
    content: "清空后无法恢复，确认继续吗？",
    success: (res) => {
      if (res.confirm) {
        clearHistory();
        items.value = [];
      }
    },
  });
}

function formatTime(time: number) {
  const date = new Date(time);
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  const hour = `${date.getHours()}`.padStart(2, "0");
  const minute = `${date.getMinutes()}`.padStart(2, "0");
  return `${month}-${day} ${hour}:${minute}`;
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 34rpx 30rpx 56rpx;
  background: #f6f7fb;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28rpx;
}

.title {
  color: #18202f;
  font-size: 42rpx;
  font-weight: 800;
}

.clear-btn {
  width: 132rpx;
  height: 64rpx;
  border-radius: 32rpx;
  background: #ffffff;
  color: #e4564f;
  font-size: 24rpx;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.record {
  display: flex;
  gap: 22rpx;
  padding: 20rpx;
  border-radius: 18rpx;
  background: #ffffff;
}

.thumb {
  width: 150rpx;
  height: 150rpx;
  flex-shrink: 0;
  border-radius: 14rpx;
  background: #e9edf5;
}

.record-main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
}

.record-title {
  color: #18202f;
  font-size: 29rpx;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.record-meta,
.record-time {
  margin-top: 12rpx;
  color: #737c8c;
  font-size: 24rpx;
}

.empty {
  padding-top: 240rpx;
  color: #7a8290;
  font-size: 28rpx;
  text-align: center;
}
</style>

