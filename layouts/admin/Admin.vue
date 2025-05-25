<script setup lang="ts">
const user = useSupabaseUser();

if (!user.value) {
  navigateTo("/admin/login");
}
</script>

<template>
  <main>
    <AdminNavBar />
    <div class="container mx-auto">
      <slot />
    </div>
  </main>
</template>
