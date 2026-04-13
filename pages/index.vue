<script setup lang="ts">
import { CDN_URL } from "@/utils/constants";
</script>

<template>
  <div class="h-screen">
    <NuxtImg
      class="fixed h-screen w-screen object-cover top-0 -z-1"
      style="filter: saturate(0)"
      :src="`${CDN_URL}/static/treeNet.jpg`"
    />
    <div class="flex flex-col md:flex-row">
      <div>
        <HexMaze class="w-[100vw] md:w-[50vw] hidden md:block" />
        <div
          class="p-4 bg-white flex items-centerf ixed top-0 md:relative"
          style="mix-blend-mode: difference"
        >
          <!-- <HexLogo class="md:mr-4" /> -->
          <h1
            class="font-bold text-8xl md:max-w-[45vw]"
            style="mix-blend-mode: difference; color: red"
          >
            Tom Barnes
          </h1>
          <!-- <HexLogo class="md:ml-8 md:block hidden" /> -->
        </div>
        <HexMaze class="w-[100vw] md:w-[50vw] hidden md:block" />
      </div>
      <div
        class="bg-white pl-8 pt-16 -right-8 h-screen w-screen md:w-[50vw] md:fixed md:top-0"
        style="mix-blend-mode: difference"
      >
        <NavLinkLens label="Poems" href="/poems" />
        <NavLinkLens label="Projects" href="/projects" />
        <NavLinkLens label="Music" href="/music" />
        <NavLinkLens label="Notebooks" href="/notebooks" />
        <NavLinkLens label="Misc" href="/misc" />
      </div>
    </div>
  </div>
</template>

<style scoped>
#intro-panel p {
  margin-bottom: 1rem;
}
</style>
