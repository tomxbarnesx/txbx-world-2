<script setup lang="ts">
interface Props {
  darkLogo?: boolean;
}

defineProps<Props>();
</script>

<template>
  <nav class="flex justify-between p-2 items-start w-full">
    <div class="flex gap-2 items-center text-black">
      <NuxtLink to="/">
        <HexLogo :dark="darkLogo" />
      </NuxtLink>
      <div>
        <h1>Tom Barnes</h1>
        <h2>Developer | Writer | Creative</h2>
      </div>
    </div>
    <div class="flex gap-2 items-center">
      <EyeIcon />
      <NavPanel />
    </div>
  </nav>
</template>
