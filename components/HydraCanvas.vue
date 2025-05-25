<script setup lang="ts">
// Note: Must be wrapped in <ClientOnly> in order to render properly
// @ts-expect-error needs a d.ts
import Hydra from "hydra-synth";

onMounted(() => {
  const h = new Hydra({
    detectAudio: false,
    makeGlobal: false,
  }).synth;

  h.osc(60, -0.015, 0.3)
    .diff(h.osc(60, 0.08).rotate(Math.PI / 2))
    .modulateScale(
      h
        .noise(3.5, 0.25)
        .modulateScale(h.osc(15).rotate(() => Math.sin(h.time / 2))),
      0.6
    )
    .color(1, 0.5, 0.4)
    .contrast(1.4)
    .add(h.src(h.o0).modulate(h.o0, 0.04), 0.6)
    .invert()
    .brightness(0.1)
    .contrast(1.2)
    .modulateScale(h.osc(2), -0.2)
    .out();
});
</script>
