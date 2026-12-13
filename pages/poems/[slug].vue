<script setup lang="ts">
const route = useRoute();
const supabase = useSupabaseClient();

const { data: poem } = await useAsyncData(
    `poem-${route.params.slug}`,
    async () => {
        const { data } = await supabase
            .from("poems")
            .select("title, content")
            .eq("slug", route.params.slug as string)
            .eq("published", true)
            .single();
        return data;
    },
);

if (!poem.value) {
    throw createError({ statusCode: 404, statusMessage: "Poem not found" });
}

useState("poemContent").value = poem.value.content ?? "";
useState("panelTitle").value = poem.value.title;
</script>

<template>
    <div>
        <NuxtLink to="/poems" class="absolute top-3 left-4 hover:text-red-500">
            <Icon name="dinkie-icons:left-hook-arrow" size="42" />
        </NuxtLink>
        <h1 class="mb-10 mt-4 text-4xl md:text-6xl">{{ poem?.title }}</h1>
        <div class="mt-4 text-xl md:text-2xl" v-html="poem?.content" />
    </div>
</template>
