<template>
  <view v-if="visible" class="ad-shell">
    <!-- #ifdef MP-WEIXIN -->
    <ad-custom
      v-if="adUnitId"
      class="ad-native"
      :unit-id="adUnitId"
      @error="handleError"
    />
    <!-- #endif -->
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const props = defineProps<{
  adUnitId?: string;
}>();

const failed = ref(false);
const visible = computed(() => Boolean(props.adUnitId) && !failed.value);

function handleError() {
  failed.value = true;
}
</script>

<style scoped>
.ad-shell {
  width: 100%;
  overflow: hidden;
  border-radius: 16rpx;
}

.ad-native {
  width: 100%;
}
</style>
