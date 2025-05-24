<script setup lang="ts">
import { useEventBus } from "@vueuse/core";
import { poemColumns } from "@/utils/tables/poemColumns";

const supabase = useSupabaseClient();
const refreshTableBus = useEventBus("refresh-table");
const toast = useToast();

definePageMeta({
  layout: "admin",
});

const { data: poems, refresh } = await useAsyncData("poems", async () =>
  supabase.from("poems").select("*").order("id")
);
// const { data: media } = await useAsyncData("media", async () =>
//   supabase.from("media").select("*").order("id")
// );

refreshTableBus.on(() => {
  toast.success({ title: "Success", message: "Poem deleted." });
  refresh();
});
</script>

<template>
  <div>
    <div class="flex justify-between items-center">
      <h1>Admin</h1>
      <Button @click="navigateTo('/admin/poem/create')">New Poem</Button>
    </div>
    <div class="py-10">
      <DataTable :columns="poemColumns" :data="poems?.data ?? []" />
    </div>
    <!-- <pre>{{ media }}</pre> -->
  </div>
</template>
