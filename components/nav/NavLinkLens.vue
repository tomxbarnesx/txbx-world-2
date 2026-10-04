<script setup lang="ts">
interface Props {
    label: string;
    href?: string;
}

defineProps<Props>();
</script>

<template>
    <NuxtLink :to="href" class="block w-fit text-inherit no-underline pointer-events-auto">
        <h2
            class="text-4xl md:text-8xl font-bold hover:invert"
            style="mix-blend-mode: difference; color: red"
        >
            {{ label }}
        </h2>
    </NuxtLink>
</template>
