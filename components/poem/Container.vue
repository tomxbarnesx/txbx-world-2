<script setup lang="ts">
import { useElementSize, useWindowSize } from "@vueuse/core";

const inner = useTemplateRef("inner");
const { height } = useElementSize(inner, undefined, { box: "border-box" });
const title = useState("panelTitle", () => "");
const minimized = useState("panelMinimized", () => false);

// Slide down so the panel's top sits one bar-height above the viewport bottom.
const panel = useTemplateRef("panel");
const { height: winHeight } = useWindowSize();
const offset = computed(() =>
    minimized.value && panel.value
        ? winHeight.value - panel.value.offsetTop - height.value
        : 0,
);
</script>

<template>
    <div
        ref="panel"
        :class="minimized && 'rounded-b-none'"
        class="glass-edge relative max-w-2xl overflow-hidden rounded-sm bg-black/85 backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_0_20px_rgba(255,255,255,0.06),0_25px_50px_-12px_rgba(0,0,0,0.25)] text-white transition-[height,transform] duration-300 ease-out"
        :style="
            height
                ? {
                      height: `${height}px`,
                      transform: `translateY(${offset}px)`,
                  }
                : undefined
        "
    >
        <button
            :aria-label="minimized ? 'Expand poem' : 'Minimize poem'"
            class="absolute right-4 z-10 hover:text-red-500"
            :class="minimized ? 'top-1/2 -translate-y-1/2' : 'top-3'"
            @click="minimized = !minimized"
        >
            <Icon
                :name="
                    minimized
                        ? 'dinkie-icons:arrows-maximize'
                        : 'dinkie-icons:arrows-minimize'
                "
                size="42"
            />
        </button>
        <div
            ref="inner"
            :class="
                minimized
                    ? 'py-4 pl-6 pr-16 pb-[max(1rem,env(safe-area-inset-bottom))]'
                    : 'glass-scroll p-8 pt-14 md:px-14 pb-18 max-h-[calc(100dvh-10rem)] md:max-h-[calc(100dvh-8rem)] overflow-y-auto'
            "
        >
            <p v-if="minimized" class="truncate text-2xl">{{ title }}</p>
            <div v-show="!minimized"><slot /></div>
        </div>
    </div>
</template>

<style scoped>
.glass-edge::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(
        135deg,
        rgba(255, 255, 255, 0.5),
        rgba(255, 255, 255, 0.08) 40%,
        transparent 80%
    );
    mask:
        linear-gradient(#000 0 0) content-box,
        linear-gradient(#000 0 0);
    mask-composite: exclude;
    pointer-events: none;
}

.glass-scroll::-webkit-scrollbar {
    width: 14px;
}
.glass-scroll::-webkit-scrollbar-track {
    background: transparent;
    margin: 6px 0;
}
.glass-scroll::-webkit-scrollbar-thumb {
    background: transparent;
    /* transparent right border = 6px gap (matches track margin); outline drawn via inset shadow */
    border-right: 6px solid transparent;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35);
    /* right radii +6px so the inner (visible) corners stay 4px */
    border-radius: 4px 10px 10px 4px / 4px;
}

/* Firefox: no gradients/borders, just a thin tinted bar */
@supports not selector(::-webkit-scrollbar) {
    .glass-scroll {
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
    }
}
</style>
