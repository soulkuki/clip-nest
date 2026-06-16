<template>
  <view class="page">
    <view class="hero">
      <view>
        <text class="eyebrow">Clip Nest</text>
        <text class="title">保存你有权使用的内容</text>
        <text class="subtitle">粘贴视频或图文分享链接，解析后保存到相册。</text>
      </view>
      <view class="status-pill">
        <text class="status-dot"></text>
        <text>Mock 模式</text>
      </view>
    </view>

    <view class="panel parser">
      <textarea
        v-model="rawInput"
        class="link-input"
        maxlength="800"
        placeholder="粘贴抖音、小红书、Instagram、X 等分享链接"
        placeholder-class="placeholder"
      />
      <view class="actions">
        <button class="secondary-btn" :disabled="loading" @tap="pasteLink">
          粘贴链接
        </button>
        <button class="primary-btn" :loading="loading" @tap="submitParse">
          立即解析
        </button>
      </view>
      <text v-if="errorMessage" class="error-text">{{ errorMessage }}</text>
    </view>

    <AdSlot :ad-unit-id="AD_CONFIG.homeFeedAdUnitId" />

    <view class="quick-grid">
      <view class="quick-item" @tap="go('/pages/faq/faq')">
        <view class="quick-icon coral">?</view>
        <text class="quick-title">常见问题</text>
        <text class="quick-copy">查看解析与保存说明</text>
      </view>
      <view class="quick-item" @tap="go('/pages/history/history')">
        <view class="quick-icon blue">H</view>
        <text class="quick-title">历史记录</text>
        <text class="quick-copy">找回最近解析内容</text>
      </view>
      <view class="quick-item" @tap="go('/pages/mine/mine')">
        <view class="quick-icon green">M</view>
        <text class="quick-title">我的</text>
        <text class="quick-copy">配置与合规提示</text>
      </view>
    </view>

    <view class="notice">
      <text>仅用于保存本人创作或已获授权的内容。请遵守原平台规则和版权要求。</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import AdSlot from "@/components/AdSlot.vue";
import { AD_CONFIG } from "@/utils/config";
import { parseLink } from "@/utils/api";
import { extractFirstUrl } from "@/utils/link";
import { saveCurrentResult, saveHistory } from "@/utils/history";

const rawInput = ref("");
const loading = ref(false);
const errorMessage = ref("");

function go(url: string) {
  uni.navigateTo({ url });
}

async function pasteLink() {
  try {
    const { data } = await uni.getClipboardData();
    rawInput.value = data;
    errorMessage.value = "";
  } catch {
    errorMessage.value = "读取剪贴板失败，请手动粘贴链接";
  }
}

async function submitParse() {
  const url = extractFirstUrl(rawInput.value);
  if (!url) {
    errorMessage.value = "请输入或粘贴有效链接";
    return;
  }

  loading.value = true;
  errorMessage.value = "";

  try {
    const result = await parseLink(url);
    saveCurrentResult(result);
    saveHistory(result);
    uni.navigateTo({ url: `/pages/result/result?id=${result.id}` });
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : "解析失败，请稍后重试";
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 36rpx 30rpx 56rpx;
  background: #f6f7fb;
  color: #18202f;
}

.hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24rpx;
  padding: 18rpx 4rpx 30rpx;
}

.eyebrow,
.title,
.subtitle {
  display: block;
}

.eyebrow {
  color: #5b73e8;
  font-size: 24rpx;
  font-weight: 700;
}

.title {
  margin-top: 12rpx;
  font-size: 46rpx;
  font-weight: 800;
  line-height: 1.2;
}

.subtitle {
  margin-top: 14rpx;
  max-width: 470rpx;
  color: #6d7482;
  font-size: 26rpx;
  line-height: 1.55;
}

.status-pill {
  display: flex;
  align-items: center;
  gap: 10rpx;
  flex-shrink: 0;
  padding: 12rpx 18rpx;
  border-radius: 999rpx;
  background: #eef3ff;
  color: #4763d8;
  font-size: 22rpx;
}

.status-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #2fcf8f;
}

.panel {
  border-radius: 18rpx;
  background: #ffffff;
  box-shadow: 0 16rpx 50rpx rgba(28, 42, 76, 0.07);
}

.parser {
  padding: 28rpx;
}

.link-input {
  width: 100%;
  height: 260rpx;
  box-sizing: border-box;
  padding: 24rpx;
  border-radius: 16rpx;
  background: #f7f8fc;
  color: #242b38;
  font-size: 28rpx;
  line-height: 1.5;
}

.placeholder {
  color: #a7afbd;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22rpx;
  margin-top: 26rpx;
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

.error-text {
  display: block;
  margin-top: 18rpx;
  color: #e4564f;
  font-size: 24rpx;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20rpx;
  margin-top: 28rpx;
}

.quick-item {
  min-height: 188rpx;
  box-sizing: border-box;
  padding: 24rpx 18rpx;
  border-radius: 18rpx;
  background: #ffffff;
}

.quick-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54rpx;
  height: 54rpx;
  border-radius: 18rpx;
  color: #ffffff;
  font-size: 24rpx;
  font-weight: 800;
}

.coral {
  background: #ff6f61;
}

.blue {
  background: #4978ff;
}

.green {
  background: #20b98f;
}

.quick-title,
.quick-copy {
  display: block;
}

.quick-title {
  margin-top: 18rpx;
  font-size: 27rpx;
  font-weight: 700;
}

.quick-copy {
  margin-top: 8rpx;
  color: #7a8290;
  font-size: 21rpx;
  line-height: 1.35;
}

.notice {
  margin-top: 28rpx;
  padding: 22rpx 24rpx;
  border-radius: 16rpx;
  background: #fff8ed;
  color: #9b6423;
  font-size: 24rpx;
  line-height: 1.5;
}
</style>

