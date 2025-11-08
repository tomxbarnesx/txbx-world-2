<script setup lang="ts">
import { CDN_URL } from "@/utils/constants";
</script>

<template>
  <div class="h-screen">
    <NuxtImg
      class="fixed h-screen w-screen object-cover top-0 -z-1"
      :src="`${CDN_URL}/static/treeNet.jpg`"
    />

    <div
      id="intro-panel"
      class="container fixed -z-1 md:max-w-2/5 left-0 right-0 mx-auto bg-black opacity-80 h-full p-20"
    >
      <div>
        <div>
          <Icon
            size="48"
            class="text-white"
            name="material-symbols:eye-tracking-outline"
          />
        </div>
        <h1>Hello.</h1>
        <p>
          I'm Tom Barnes, a developer, writer, and creative based in Brooklyn,
          NY.
        </p>
        <p>
          Part-portfolio, part-playground, this site collects various
          professional and creative works aimed at expanding the boundaries of
          digital storytelling.
        </p>
        <p>I seek new ways for words to bloom in digital spaces.</p>
        <p>
          If the kids don't want to read anymore, then words must be redeemed.
        </p>
        <p>Please, enjoy and explore.</p>
        <h1>Where to Next?</h1>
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
