<template>
  <div ref="navRef">
    <div
      :class="[
        'menu-overlay fixed top-0 bottom-0 bg-[#be0b0bde] z-20 transition-all duration-[350ms] ease-in-out',
        'overflow-auto w-full',
        open
          ? 'right-0 opacity-100 visible pointer-events-auto'
          : '-right-full opacity-0 invisible pointer-events-none',
      ]"
    >
      <ul
        class="relative top-2.5 text-white font-extralight hidden mt-5 text-5xl flex-col justify-between min-h-[90vh] px-16 py-8 pt-8 pb-16"
        :style="{ display: open ? 'flex' : 'none' }"
      >
        <div>
          <NuxtLink class="no-underline" to="/poems" @click="toggleMenu">
            <li>Poems</li>
          </NuxtLink>
        </div>
      </ul>
    </div>
    <div
      id="hamby"
      :class="[
        'absolute top-2 right-0 w-[70px] h-15 z-20 overflow-hidden cursor-pointer pointer-events-auto',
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
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

// Reactive state
const open = ref(false);
const navRef = ref(null);

// Methods
const toggleMenu = () => {
  open.value = !open.value;
};

const handleClickOutside = (e) => {
  if (navRef.value && navRef.value.contains(e.target)) {
    return;
  }
  open.value = false;
};

// Lifecycle hooks
onMounted(() => {
  document.addEventListener("mousedown", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});

// Watch for open state changes to manage event listeners
watch(open, (newValue) => {
  if (newValue) {
    document.addEventListener("mousedown", handleClickOutside);
  } else {
    document.removeEventListener("mousedown", handleClickOutside);
  }
});
</script>

<style scoped>
/* Responsive menu overlay */
@media (min-width: 768px) {
  /* Make overlay smaller on desktop */
  .menu-overlay {
    width: 45% !important;
    box-shadow: 0 0 0.4em rgba(0, 0, 0, 0.1);
    overflow-y: unset;
  }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .menu-overlay {
    width: 55% !important;
  }
}

@media (min-width: 1024px) {
  .menu-overlay {
    width: 40% !important;
  }
}

@media (min-width: 1224px) {
  .menu-overlay {
    width: 30% !important;
  }
}
</style>
