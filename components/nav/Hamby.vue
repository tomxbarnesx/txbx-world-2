<template>
  <div
    id="hamby"
    :class="[
      'absolute top-2 right-0 w-[70px] h-16 z-20 overflow-hidden cursor-pointer pointer-events-auto',
      { fixed: open },
    ]"
    @click="toggleMenu"
  >
    <div
      :class="[
        'absolute w-10 h-1 bg-black transition-all duration-[350ms] ease-in-out top-5',
        { 'rotate-[225deg] top-[30px] bg-white h-[2px]': open },
      ]"
    ></div>
    <div
      :class="[
        'absolute w-10 h-1 bg-black transition-all duration-[350ms] ease-in-out',
        open ? 'top-[30px] rotate-[-225deg] bg-white h-[2px]' : 'top-[35px]',
      ]"
    ></div>
  </div>
</template>

<script setup>
const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
});
</script>
