<script setup lang="ts">
const supabase = useSupabaseClient();

interface Props {
  /**
   * Switches navigation link to external,
   * forcing a refresh
   * @default false
   */
  external?: boolean;
}
withDefaults(defineProps<Props>(), {
  external: false,
});

const logout = async () => {
  await supabase.auth.signOut();
  navigateTo("/admin/login");
};
</script>

<template>
  <nav class="flex justify-between p-2">
    <NuxtLink to="/admin" :external="external">
      <HexLogo />
    </NuxtLink>
    <Button @click="logout">Logout</Button>
  </nav>
</template>
