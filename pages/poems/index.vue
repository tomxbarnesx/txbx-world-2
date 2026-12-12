<script setup lang="ts">
const supabase = useSupabaseClient();

const { data: poems } = await useAsyncData("poems", async () => {
  const { data } = await supabase
    .from("poems")
    .select("title, slug")
    .eq("published", true)
    .order("created_at", { ascending: false });
  return data ?? [];
});
</script>

<template>
  <div>
    <h1>Poems</h1>
    <ul class="mt-4">
      <li v-for="poem in poems" :key="poem.slug">
        <NuxtLink :to="`/poems/${poem.slug}`">{{ poem.title }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>
