<script setup lang="ts">
import { CDN_URL } from "@/utils/constants";
</script>

<template>
  <div class="h-screen">
    <NuxtImg
      class="fixed h-screen w-screen object-cover top-0 -z-1"
      :src="`${CDN_URL}/static/treeNet.jpg`"
    />
    <div id="intro-panel" class="container mt-25 md:max-w-2/5 bg-black p-20">
      <div>
        <p>
          This site is part-portfolio, part-playground, part-garden. I seek new
          ways for words to bloom in digital spaces.
        </p>
        <p>
          If the kids don't want to read anymore, then words must be redeemed.
        </p>
        <p>Please, enjoy and explore.</p>
        <p>
          I try to let every piece speak for itself, where possible. But in many
          places, you'll find this [eye] icon, which provide a little more
          perspective.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
#intro-panel p {
  margin-bottom: 1rem;
}
</style>
