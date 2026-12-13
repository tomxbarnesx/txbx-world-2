<script setup lang="ts">
const poemContent = useState("poemContent", () => "");
</script>

<template>
    <div class="container mx-auto px-3 md:px-4 pt-32 pb-4 md:pt-24 md:pb-8">
        <PoemContainer>
            <NuxtPage :transition="{ name: 'poem-fade', mode: 'out-in' }" />
        </PoemContainer>
        <ClientOnly>
            <HydraCanvas :content="poemContent" />
        </ClientOnly>
    </div>
</template>

<style>
.poem-fade-enter-active,
.poem-fade-leave-active {
    transition: opacity 0.15s ease;
}
.poem-fade-enter-from,
.poem-fade-leave-to {
    opacity: 0;
}
</style>
