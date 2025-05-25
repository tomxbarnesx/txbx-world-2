<script setup lang="ts">
const supabase = useSupabaseClient();

const logout = async () => {
  await supabase.auth.signOut();
  navigateTo("/admin/login");
};
</script>

<template>
  <nav class="flex justify-between p-2">
    <NuxtLink to="/admin">
      <HexLogo />
    </NuxtLink>
    <Button @click="logout">Logout</Button>
  </nav>
</template>
