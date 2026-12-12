<script setup lang="ts">
const route = useRoute();
const supabase = useSupabaseClient();

const { data: poem } = await useAsyncData(`poem-${route.params.slug}`, async () => {
  const { data } = await supabase
    .from("poems")
    .select("title, content")
    .eq("slug", route.params.slug as string)
    .eq("published", true)
    .single();
  return data;
});

if (!poem.value) {
  throw createError({ statusCode: 404, statusMessage: "Poem not found" });
}
</script>

<template>
  <div>
    <NuxtLink to="/poems">← Back</NuxtLink>
    <h1 class="mt-4">{{ poem?.title }}</h1>
    <div class="mt-4" v-html="poem?.content" />
  </div>
</template>
