<script setup lang="ts">
// Note: This component must be wrapped in <ClientOnly> in order to render properly in Nuxt
// @ts-expect-error needs a d.ts
import Hydra from "hydra-synth";
import { useWindowSize } from "@vueuse/core";

const { width, height } = useWindowSize();
const hydraCanvas = useTemplateRef("hydraCanvas");
const hydra = ref<Hydra>();

interface Props {
  content?: string;
}

const props = defineProps<Props>();

onMounted(() => {
  hydra.value = new Hydra({
    detectAudio: false,
    makeGlobal: false,
    canvas: hydraCanvas.value,
  }).synth;

  const {
    src,
    osc,
    // gradient,
    // shape,
    // voronoi,
    noise,
    // s0,
    // s1,
    // s2,
    // s3,
    o0,
    // o1,
    // o2,
    // o3,
    // render,
    time,
  } = hydra.value;

  osc(60, -0.015, 0.3)
    .diff(osc(60, 0.08).rotate(Math.PI / 2))
    .modulateScale(
      noise(3.5, 0.25).modulateScale(osc(15).rotate(() => Math.sin(time / 2))),
      0.6
    )
    .color(1, 0.5, 0.4)
    .contrast(1.4)
    .add(src(o0).modulate(o0, 0.04), 0.6)
    .invert()
    .brightness(0.1)
    .contrast(1.2)
    .modulateScale(osc(2), -0.2)
    .out();
});

watch(
  () => props.content,
  () => {
    const {
      osc,
      // gradient,
      // shape,
      voronoi,
      // s0,
      // s1,
      // s2,
      // s3,
      o0,
      // o1,
      // o2,
      // o3,
      // render,
      time,
    } = hydra.value;
    voronoi(8, 1)
      .mult(
        osc(10, 0.1, () => Math.sin(time) * 3)
          .saturate(3)
          .kaleid(200)
      )
      .modulate(o0, 0.5)
      .add(o0, 0.8)
      .scrollY(-0.01)
      .scale(0.99)
      .modulate(voronoi(8, 1), 0.008)
      .luma(0.3)
      .out();
  }
);

onUnmounted(() => {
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
