<template>
  <div ref="navRef">
    <div
      :class="[
        'menu-overlay fixed top-0 bottom-0 bg-black z-20 transition-all duration-[350ms] ease-in-out',
        'overflow-auto w-full',
        open
          ? 'right-0 opacity-100 visible pointer-events-auto'
          : '-right-full opacity-0 invisible pointer-events-none',
      ]"
    >
      <ul
        class="relative top-2.5 text-white hidden mt-5 font-thin text-xl uppercase text-center flex-col justify-between min-h-[90vh] px-16 py-8 pt-8 pb-16"
        :style="{ display: open ? 'flex' : 'none' }"
      >
        <div>
          <NuxtLink class="no-underline" to="/" @click="toggleMenu">
            <li class="menu-item">Home</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/undercovered" @click="toggleMenu">
            <li class="menu-item">Undercovered</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/flashpoint" @click="toggleMenu">
            <li class="menu-item">Flashpoint</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/features" @click="toggleMenu">
            <li class="menu-item">Features</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/projects" @click="toggleMenu">
            <li class="menu-item">Projects</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/sign-up" @click="toggleMenu">
            <li class="menu-item">Sign up</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/about" @click="toggleMenu">
            <li class="menu-item">About</li>
          </NuxtLink>
          <NuxtLink class="no-underline" to="/contact" @click="toggleMenu">
            <li class="menu-item">Contact Us</li>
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
/* Menu item styles */
.menu-item {
  text-decoration: none !important;
  padding-bottom: 10px;
  padding-top: 12px;
  border-bottom: 1px solid white;
  list-style: none;
  color: #ffffff; /* text-white */
  transition: all 150ms ease;
}

.menu-item:hover {
  color: #dc2626; /* text-red-600 */
  padding-right: 3px;
}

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
