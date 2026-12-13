<script setup lang="ts">
interface Props {
    darkLogo?: boolean;
}

defineProps<Props>();

const { reroll } = usePanelColor();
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
                class="text-black font-bold text-5xl md:hidden"
                style="mix-blend-mode: difference"
            >
                Tom Barnes
            </h1>
        </div>
        <div class="flex gap-2 items-center pointer-events-auto z-50">
            <button
                type="button"
                aria-label="Re-roll panel color"
                class="group cursor-pointer text-black"
                style="mix-blend-mode: difference"
                @click="reroll"
            >
                <Icon
                    name="dinkie-icons:die-face5"
                    size="2rem"
                    class="group-hover:hidden"
                />
                <Icon
                    name="dinkie-icons:die-face5-filled"
                    size="2rem"
                    class="hidden group-hover:inline-block"
                />
            </button>
            <!-- <EyeIcon /> -->
            <!-- <HexLogo :dark="!darkLogo" /> -->
            <!-- <NavPanel /> -->
        </div>
    </nav>
</template>
