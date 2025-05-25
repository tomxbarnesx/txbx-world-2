<script setup lang="ts">
const cloundfontPrefix = computed(() => process.env.CLOUDFRONT_CDN!);
</script>
<template>
  <NuxtImg :src="`${cloundfontPrefix}/static/treeNet.jpg`" />
</template>
