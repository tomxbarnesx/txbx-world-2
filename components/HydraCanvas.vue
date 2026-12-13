<script setup lang="ts">
// Note: This component must be wrapped in <ClientOnly> in order to render properly in Nuxt
// @ts-expect-error needs a d.ts
import Hydra from "hydra-synth";
import { useWindowSize } from "@vueuse/core";
import type { RGB } from "~/utils/hydraParams";

const NEUTRAL: RGB = [1, 1, 1];
const FADE_MS = 300;
const CYCLE_MS = 4000;

const { width, height } = useWindowSize();
const hydraCanvas = useTemplateRef("hydraCanvas");
const hydra = ref<Hydra>();

const props = defineProps<{ content?: string }>();

// Tint eases from `from` to `to` over FADE_MS, sampled by hydra every frame.
let from: RGB = NEUTRAL;
let to: RGB = NEUTRAL;
let start = 0;
const currentTint = (): RGB => {
  const t = Math.min((performance.now() - start) / FADE_MS, 1);
  return from.map((v, i) => v + (to[i]! - v) * t) as RGB;
};
const fadeTo = (tint: RGB) => {
  from = currentTint();
  to = tint;
  start = performance.now();
};

let cycle: ReturnType<typeof setInterval> | undefined;
const apply = (content = "") => {
  clearInterval(cycle);
  const { tints } = toHydraParams(extractFeatures(content));
  if (!tints.length) return fadeTo(NEUTRAL);
  let i = 0;
  fadeTo(tints[0]!);
  if (tints.length > 1) {
    cycle = setInterval(() => fadeTo(tints[++i % tints.length]!), CYCLE_MS);
  }
};

onMounted(() => {
  hydra.value = new Hydra({
    detectAudio: false,
    makeGlobal: false,
    canvas: hydraCanvas.value,
  }).synth;

  const { src, osc, noise, o0, time } = hydra.value;

  osc(60, -0.015, 0.3)
    .diff(osc(60, 0.08).rotate(Math.PI / 2))
    .modulateScale(
      noise(3.5, 0.25).modulateScale(osc(15).rotate(() => Math.sin(time / 2))),
      0.6
    )
    .contrast(1.4)
    .add(src(o0).modulate(o0, 0.04), 0.6)
    .brightness(0.1)
    .contrast(1.2)
    .modulateScale(osc(2), -0.2)
    .saturate(0)
    .color(
      () => currentTint()[0],
      () => currentTint()[1],
      () => currentTint()[2]
    )
    .out();

  apply(props.content);
});

watch(() => props.content, (c) => apply(c));

onUnmounted(() => {
  clearInterval(cycle);
  hydra.value = null;
});
</script>
<template>
  <canvas
    ref="hydraCanvas"
    :width="width"
    :height="height"
    class="h-screen w-screen fixed left-0 top-0 -z-1"
  />
</template>
