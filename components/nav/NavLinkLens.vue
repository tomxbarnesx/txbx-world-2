<script setup lang="ts">
interface Props {
  label: string;
  href?: string;
}

defineProps<Props>();
</script>

<template>
  <NuxtLink :to="href" class="block text-inherit no-underline">
    <h1
      class="font-bold text-8xl w-[50vw] hover:invert"
      style="mix-blend-mode: difference; color: red"
    >
      {{ label }}
    </h1>
  </NuxtLink>
</template>
