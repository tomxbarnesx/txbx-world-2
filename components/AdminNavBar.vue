<script setup lang="ts">
const supabase = useSupabaseClient();

interface Props {
  disableLogin?: boolean;
}

defineProps<Props>();

const logout = async () => {
  await supabase.auth.signOut();
  navigateTo("/admin/login");
};
</script>

<template>
  <nav class="flex justify-between p-2">
    <div class="flex gap-2">
      <NuxtLink to="/">
        <HexLogo />
      </NuxtLink>
      <Button variant="link" @click="navigateTo('/admin')">
        <Icon
          name="material-symbols:castle-outline"
          size="1.75rem"
          class="block!"
        />
      </Button>
    </div>
    <Button variant="link" @click="logout">Logout</Button>
  </nav>
</template>
