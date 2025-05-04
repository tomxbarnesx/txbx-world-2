<script setup lang="ts">
const supabase = useSupabaseClient();

const logout = async () => {
  await supabase.auth.signOut();
  navigateTo("/admin/login");
};
</script>

<template>
  <nav class="flex justify-end p-2">
    <Button @click="logout">Logout</Button>
  </nav>
</template>
