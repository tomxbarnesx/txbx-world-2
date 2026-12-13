<script setup lang="ts">
const supabase = useSupabaseClient();
useState("poemContent").value = "";
useState("panelTitle").value = "Poems";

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
        <h1 class="text-4xl md:text-6xl mb-10 mt-4">Poems</h1>
        <ul class="mt-4 text-xl md:text-2xl">
            <li v-for="poem in poems" :key="poem.slug">
                <NuxtLink
                    :to="`/poems/${poem.slug}`"
                    class="hover:text-red-500"
                    >{{ poem.title }}</NuxtLink
                >
            </li>
        </ul>
    </div>
</template>
