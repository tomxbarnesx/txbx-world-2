<script setup lang="ts">
interface Props {
    label: string;
    href?: string;
}

defineProps<Props>();
</script>

<template>
    <NuxtLink :to="href" class="block text-inherit no-underline">
        <h2
            class="text-4xl md:text-8xl font-bold w-[50vw] hover:invert"
            style="mix-blend-mode: difference; color: red"
        >
            {{ label }}
        </h2>
    </NuxtLink>
</template>
