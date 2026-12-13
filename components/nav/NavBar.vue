<script setup lang="ts">
interface Props {
    darkLogo?: boolean;
}

defineProps<Props>();

const { reroll } = usePanelColor();
const route = useRoute();
const isIndex = computed(() => route.path === "/");
</script>

<template>
    <nav
        class="flex justify-between p-2 items-start fixed top-0 w-full pointer-events-none"
    >
        <div class="flex gap-2 items-center z-50 pointer-events-auto">
            <NuxtLink to="/">
                <HexLogo :dark="darkLogo" />
            </NuxtLink>
            <h1
                v-if="isIndex"
                class="text-black font-bold text-5xl md:hidden"
                style="mix-blend-mode: difference"
            >
                Tom Barnes
            </h1>
        </div>
        <div
            v-if="isIndex"
            class="flex gap-2 items-center pointer-events-auto z-50"
        >
            <button
                type="button"
                aria-label="Re-roll panel color"
                class="cursor-pointer text-black mix-blend-difference hover:text-red-500 hover:mix-blend-normal"
                @click="reroll"
            >
                <Icon name="dinkie-icons:game-die" size="2rem" />
            </button>
            <!-- <EyeIcon /> -->
            <!-- <HexLogo :dark="!darkLogo" /> -->
            <!-- <NavPanel /> -->
        </div>
    </nav>
</template>
