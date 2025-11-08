<script setup lang="ts">
const user = useSupabaseUser();

if (!user.value) {
  navigateTo("/admin/login");
}
</script>

<template>
  <main>
    <NavAdminNavBar />
    <div class="container mx-auto">
      <slot />
    </div>
  </main>
</template>
