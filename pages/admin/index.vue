<script setup lang="ts">
import type { Tables } from "@/types/database.types";
const supabase = useSupabaseClient();

const poemState = useState<Tables<"poems">[]>(() => []);
const mediaState = useState<Tables<"media">[]>(() => []);

definePageMeta({
  layout: "admin",
});

await callOnce(async () => {
  const { data: poems } = await supabase.from("poems").select("*").order("id");
  const { data: media } = await supabase.from("media").select("*").order("id");

  if (poems === null || media === null) {
    throw new Error("Failed to fetch poems or media");
  }

  poemState.value = poems;
  mediaState.value = media;
});
</script>

<template>
  <div>
    <h1>Admin</h1>
    <p>Number of poems: {{ poemState.length }}</p>
    <p>Number of media: {{ mediaState.length }}</p>
  </div>
</template>
