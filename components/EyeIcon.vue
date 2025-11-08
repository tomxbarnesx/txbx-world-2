<script setup lang="ts">
interface Props {
  size?: number;
}

const props = withDefaults(defineProps<Props>(), {
  size: 48,
});
</script>

<template>
  <div
    class="border-4 border-black w-12 h-12 flex justify-center items-center rounded-full z-50"
  >
    <div class="animation">
      <svg
        version="1.1"
        id="Layer_1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        x="0px"
        y="0px"
        :width="`${props.size}px`"
        :height="`${props.size * 0.57}px`"
        viewBox="0 0 283.2 162"
        style="enable-background: new 0 0 283.2 160.8"
        xml:space="preserve"
      >
        <circle class="st0 iris" cx="141.7" cy="80.5" r="66" />
        <circle class="pupil" cx="141.7" cy="80.5" r="32" />
        <circle class="st1 pupil pupil__dot" cx="152.7" cy="66.2" r="7.8" />
        <path
          class="st2 outline"
          d="M272.6,80.5c0,0-58.6,70.6-130.9,70.6S10.8,80.5,10.8,80.5S69.4,9.9,141.7,9.9S272.6,80.5,272.6,80.5z"
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.iris {
  animation: irisAnim 10s ease-in-out infinite 0.5s;
}

.pupil {
  animation: pupilAnim 10s ease-in-out infinite 0.5s;
  position: absolute;
}

.pupil__dot {
  fill: #ffffff;
  position: relative;
}

@keyframes irisAnim {
  20% {
    transform: translateX(30px);
  }

  60% {
    transform: translateX(-30px);
  }
}

@keyframes pupilAnim {
  20% {
    transform: translateX(40px);
  }

  60% {
    transform: translateX(-40px);
  }
}

.st0 {
  fill: #be0b0bde;
}

.st1 {
  fill: #8b3232;
}

.st2 {
  fill: none;
  stroke: #000000;
  stroke-width: 18;
  stroke-miterlimit: 10;
}
</style>
