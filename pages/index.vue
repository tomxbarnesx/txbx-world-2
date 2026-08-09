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
        <div class="flex flex-col h-screen md:flex-row md:justify-between">
            <div
                class="top-0 right-0 pr-1 md:pt-4 md:w-[46vw] bg-white"
                style="mix-blend-mode: difference"
            >
                <h1
                    class="fixed right-2 max-w-lg text-right ml-auto md:static font-bold text-5xl hidden md:block md:text-8xl md:pr-8"
                    style="mix-blend-mode: difference"
                >
                    Tom Barnes
                </h1>
            </div>
            <div
                class="bg-white w-screen overflow-hidden pl-4 pt-26 h-[50vh] md:h-screen md:pl-8 md:pt-4 md:w-[46vw] md:top-0 z-50"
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
