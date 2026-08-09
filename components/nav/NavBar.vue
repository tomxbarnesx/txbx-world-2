<script setup lang="ts">
interface Props {
    darkLogo?: boolean;
}

defineProps<Props>();
</script>

<template>
    <nav
        class="flex justify-between p-2 items-start fixed top-0 w-full pointer-events-none"
    >
        <div class="flex gap-2 items-center z-50 pointer-events-auto">
            <NuxtLink to="/">
                <HexLogo :dark="!darkLogo" />
            </NuxtLink>
            <h1
                class="font-bold text-5xl md:hidden"
                style="mix-blend-mode: difference"
            >
                Tom Barnes
            </h1>
        </div>
        <div class="flex gap-2 items-center pointer-events-auto">
            <!-- <EyeIcon /> -->
            <!-- <HexLogo :dark="!darkLogo" /> -->
            <!-- <NavPanel /> -->
        </div>
    </nav>
</template>
