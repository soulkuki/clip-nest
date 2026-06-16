<template>
  <view class="page">
    <text class="title">常见问题</text>
    <view class="qa" v-for="item in questions" :key="item.q">
      <text class="q">{{ item.q }}</text>
      <text class="a">{{ item.a }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
const questions = [
  {
    q: "现在为什么是 Mock 模式？",
    a: "当前版本先完成前端流程，解析结果由本地模拟数据返回。后续接入后端后，可以直接切换到真实解析接口。",
  },
  {
    q: "为什么需要后端？",
    a: "小程序请求和下载都需要合法域名，且平台解析逻辑不适合暴露在前端。后端负责识别平台、解析资源和返回可下载地址。",
  },
  {
    q: "保存失败怎么办？",
    a: "请确认已允许相册权限。真实接口上线后，还要确认资源下载域名已配置到微信小程序后台。",
  },
  {
    q: "可以解析哪些内容？",
    a: "前端已支持视频和图集两类结果展示。具体平台和成功率以后端解析服务能力为准。",
  },
];
</script>

<style scoped>
.page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 34rpx 30rpx 56rpx;
  background: #f6f7fb;
  color: #18202f;
}

.title {
  display: block;
  margin-bottom: 28rpx;
  font-size: 42rpx;
  font-weight: 800;
}

.qa {
  margin-bottom: 20rpx;
  padding: 28rpx;
  border-radius: 18rpx;
  background: #ffffff;
}

.q,
.a {
  display: block;
}

.q {
  font-size: 30rpx;
  font-weight: 800;
}

.a {
  margin-top: 16rpx;
  color: #667080;
  font-size: 26rpx;
  line-height: 1.6;
}
</style>

