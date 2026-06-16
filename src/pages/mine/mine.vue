<template>
  <view class="page">
    <view class="profile">
      <view class="logo">CN</view>
      <view>
        <text class="title">Clip Nest</text>
        <text class="subtitle">前端壳已预留后端解析与广告配置</text>
      </view>
    </view>

    <view class="card">
      <text class="card-title">当前状态</text>
      <view class="row">
        <text>解析模式</text>
        <text class="value">Mock</text>
      </view>
      <view class="row">
        <text>后端接口</text>
        <text class="value muted">待配置</text>
      </view>
      <view class="row">
        <text>广告位</text>
        <text class="value muted">已预留</text>
      </view>
    </view>

    <view class="card">
      <text class="card-title">上线前需要补齐</text>
      <text class="copy">1. 后端 HTTPS 域名与 /api/parse 接口</text>
      <text class="copy">2. 微信后台 request/download 合法域名</text>
      <text class="copy">3. 隐私政策、用户协议、相册权限说明</text>
      <text class="copy">4. 流量主广告位 ID，可在配置中开启</text>
    </view>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 34rpx 30rpx 56rpx;
  background: #f6f7fb;
  color: #18202f;
}

.profile {
  display: flex;
  align-items: center;
  gap: 22rpx;
  margin-bottom: 30rpx;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 108rpx;
  height: 108rpx;
  border-radius: 28rpx;
  background: linear-gradient(135deg, #4978ff, #20b98f);
  color: #ffffff;
  font-size: 34rpx;
  font-weight: 800;
}

.title,
.subtitle {
  display: block;
}

.title {
  font-size: 40rpx;
  font-weight: 800;
}

.subtitle {
  margin-top: 8rpx;
  color: #6d7482;
  font-size: 25rpx;
}

.card {
  margin-bottom: 22rpx;
  padding: 28rpx;
  border-radius: 18rpx;
  background: #ffffff;
}

.card-title {
  display: block;
  margin-bottom: 18rpx;
  font-size: 30rpx;
  font-weight: 800;
}

.row {
  display: flex;
  justify-content: space-between;
  padding: 18rpx 0;
  color: #596273;
  font-size: 26rpx;
}

.value {
  color: #20a47f;
  font-weight: 700;
}

.muted {
  color: #8a93a3;
}

.copy {
  display: block;
  margin-top: 14rpx;
  color: #667080;
  font-size: 25rpx;
  line-height: 1.55;
}
</style>
