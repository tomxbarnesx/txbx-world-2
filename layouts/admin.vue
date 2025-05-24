<script setup lang="ts">
const user = useSupabaseUser();

if (!user.value) {
  console.log("User not logged in");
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
