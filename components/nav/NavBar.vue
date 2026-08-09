<script setup lang="ts">
interface Props {
    darkLogo?: boolean;
}

defineProps<Props>();
</script>

<template>
    <nav class="flex justify-between p-2 items-start fixed top-0 z-50">
        <div class="flex gap-2 items-center text-black">
            <NuxtLink to="/">
                <HexLogo :dark="!darkLogo" />
            </NuxtLink>
        </div>
        <div class="flex gap-2 items-center">
            <!-- <EyeIcon /> -->
            <!-- <HexLogo :dark="!darkLogo" /> -->
            <!-- <NavPanel /> -->
        </div>
    </nav>
</template>
