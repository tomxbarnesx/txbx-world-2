<script setup lang="ts">
import { CDN_URL } from "@/utils/constants";
</script>

<template>
  <div class="h-screen">
    <NuxtImg
      class="fixed h-screen w-screen object-cover top-0 -z-1"
      :src="`${CDN_URL}/static/treeNet.jpg`"
    />
    <div id="intro-panel" class="container md:max-w-2/5 ml-auto bg-black p-20">
      <div>
        <div class="mb-4">
          <h1>Tom Barnes</h1>
          <h2>Developer | Writer | Creative</h2>
        </div>
        <p>
          Welcome to my site. Part portfolio, part playground, sandbox, testing
          ground for larger platform ideas. I seek new ways for words to bloom
          in digital spaces.
        </p>
        <p>
          I believe the written word still has a unique, imaginative power no
          other media can capture. I believe storytelling must adapt to the
          latest mediums. If people no longer want to read, then words must be
          redeemed.
        </p>
        <!-- <p>
          Most of my experiments here, and across my professional work, are
          directed towards this end — making words feel playful, urgent, and
          powerful in an increasingly oversaturated and saccrine media
          landscape.
        </p> -->
        <p>Please, enjoy and explore.</p>
        <Icon size="3rem" name="pixelarticons:eye" />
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
