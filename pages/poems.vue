<template>
    <div class="container mx-auto px-4 pt-24 pb-8">
        <PoemContainer>
            <NuxtPage :transition="{ name: 'poem-fade', mode: 'out-in' }" />
        </PoemContainer>
        <ClientOnly>
            <HydraCanvas />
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
