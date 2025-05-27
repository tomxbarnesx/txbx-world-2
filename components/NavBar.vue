<script setup lang="ts">
interface Props {
  darkLogo?: boolean;
}

defineProps<Props>();
</script>

<template>
  <nav class="flex justify-between p-2">
    <div class="flex gap-2 items-center text-black">
      <NuxtLink to="/">
        <HexLogo :dark="darkLogo" />
      </NuxtLink>
    </div>
  </nav>
</template>
