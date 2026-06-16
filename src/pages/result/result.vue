<template>
  <view class="page">
    <view v-if="result" class="content">
      <view class="topbar">
        <view>
          <text class="label">{{ result.platform }}</text>
          <text class="title">{{ result.title }}</text>
        </view>
        <button class="ghost-btn" @tap="copySource">复制链接</button>
      </view>

      <view class="author">
        <image v-if="result.author.avatar" class="avatar" :src="result.author.avatar" />
        <view v-else class="avatar fallback">C</view>
        <text>{{ result.author.name }}</text>
      </view>

      <view v-if="result.type === 'video'" class="media-card">
        <image class="cover" :src="result.coverUrl" mode="aspectFill" />
        <view class="media-mask">
          <text>视频资源已解析</text>
          <text class="media-hint">保存到相册后查看原文件</text>
        </view>
      </view>

      <view v-else class="image-grid">
        <image
          v-for="(image, index) in result.images"
          :key="image"
          class="grid-image"
          :src="image"
          mode="aspectFill"
          @tap="preview(index)"
        />
      </view>

      <view class="actions">
        <button
          v-if="result.type === 'video'"
          class="primary-btn"
          :loading="saving"
          @tap="saveParsedVideo"
        >
          保存视频
        </button>
        <button
          v-else
          class="primary-btn"
          :loading="saving"
          @tap="saveAllImages"
        >
          保存全部图片
        </button>
        <button class="secondary-btn" @tap="goHome">继续解析</button>
      </view>

      <AdSlot :ad-unit-id="AD_CONFIG.resultFeedAdUnitId" />
    </view>

    <view v-else class="empty">
      <text class="empty-title">没有找到解析结果</text>
      <button class="primary-btn" @tap="goHome">返回首页</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AdSlot from "@/components/AdSlot.vue";
import type { ParseResult } from "@/types/parse";
import { AD_CONFIG } from "@/utils/config";
import { findHistory, getCurrentResult } from "@/utils/history";
import { saveImage, saveImages, saveVideo } from "@/utils/media";

const result = ref<ParseResult | null>(null);
const saving = ref(false);

onLoad((query) => {
  const id = String(query?.id || "");
  result.value = findHistory(id) || getCurrentResult();
});

function goHome() {
  uni.navigateBack({ delta: 1 });
}

function copySource() {
  if (!result.value) return;
  uni.setClipboardData({ data: result.value.sourceUrl });
}

function preview(index: number) {
  const urls = result.value?.images || [];
  uni.previewImage({ urls, current: urls[index] });
}

async function saveParsedVideo() {
  if (!result.value?.videoUrl) return;
  saving.value = true;
  try {
    await saveVideo(result.value.videoUrl);
    uni.showToast({ title: "已保存", icon: "success" });
  } catch {
    uni.showToast({ title: "保存失败", icon: "none" });
  } finally {
    saving.value = false;
  }
}

async function saveAllImages() {
  const urls = result.value?.images || [];
  if (!urls.length) return;
  saving.value = true;
  try {
    await saveImages(urls);
    uni.showToast({ title: "已保存", icon: "success" });
  } catch {
    uni.showToast({ title: "部分保存失败", icon: "none" });
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 32rpx 30rpx 56rpx;
  box-sizing: border-box;
  background: #f6f7fb;
  color: #18202f;
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 24rpx;
}

.label,
.title {
  display: block;
}

.label {
  color: #4978ff;
  font-size: 24rpx;
  font-weight: 700;
}

.title {
  margin-top: 10rpx;
  font-size: 38rpx;
  font-weight: 800;
  line-height: 1.25;
}

.ghost-btn {
  flex-shrink: 0;
  width: 170rpx;
  height: 68rpx;
  border-radius: 34rpx;
  background: #ffffff;
  color: #4978ff;
  font-size: 24rpx;
}

.author {
  display: flex;
  align-items: center;
  gap: 14rpx;
  margin: 28rpx 0;
  color: #656e7d;
  font-size: 25rpx;
}

.avatar {
  width: 54rpx;
  height: 54rpx;
  border-radius: 50%;
}

.fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #20b98f;
  color: #ffffff;
  font-weight: 800;
}

.media-card {
  position: relative;
  overflow: hidden;
  height: 780rpx;
  border-radius: 20rpx;
  background: #0d1018;
}

.cover {
  width: 100%;
  height: 100%;
  opacity: 0.56;
}

.media-mask {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 34rpx;
  font-weight: 800;
}

.media-hint {
  margin-top: 16rpx;
  color: rgba(255, 255, 255, 0.72);
  font-size: 24rpx;
  font-weight: 400;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18rpx;
}

.grid-image {
  width: 100%;
  height: 430rpx;
  border-radius: 18rpx;
  background: #e9edf5;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22rpx;
  margin: 30rpx 0;
}

.primary-btn,
.secondary-btn {
  height: 92rpx;
  border-radius: 46rpx;
  font-size: 30rpx;
}

.primary-btn {
  background: linear-gradient(135deg, #4978ff, #20b98f);
  color: #ffffff;
}

.secondary-btn {
  border: 2rpx solid #4978ff;
  background: #ffffff;
  color: #4978ff;
}

.empty {
  padding-top: 220rpx;
  text-align: center;
}

.empty-title {
  display: block;
  margin-bottom: 36rpx;
  color: #6d7482;
  font-size: 30rpx;
}
</style>

