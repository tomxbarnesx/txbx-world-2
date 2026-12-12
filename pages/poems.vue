<template>
  <div class="container mx-auto px-4 pt-24 pb-8">
    <div class="max-w-2xl p-8 bg-black text-white">
      <NuxtPage />
    </div>
    <ClientOnly>
      <HydraCanvas />
    </ClientOnly>
  </div>
</template>
