<script setup lang="ts">
import PoemForm from "@/components/forms/PoemForm.vue";

definePageMeta({
  layout: "admin",
});

const route = useRoute();
const supabase = useSupabaseClient();
const toast = useToast();

const { data: poem } = await useAsyncData("poem", async () =>
  supabase
    .from("poems")
    .select("*")
    .eq("slug", route.params.slug as string)
    .single()
);

const id = ref<string>(poem.value?.data?.id ?? "");
const title = ref<string>(poem.value?.data?.title ?? "");
const slug = ref<string>(poem.value?.data?.slug ?? "");
const description = ref<string>(poem.value?.data?.description ?? "");
const content = ref<string>(poem.value?.data?.content ?? "");
const loading = ref(false);

async function updatePoem() {
  try {
    loading.value = true;

    const payload = {
      id: id.value,
      title: title.value,
      slug: slug.value,
      description: description.value,
      content: content.value,
    };
    const { error } = await supabase.from("poems").upsert(payload).select();

    if (error) throw error;
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
    toast.success({ title: "Success", message: "Poem updated." });
    navigateTo("/admin");
  }
}
</script>

<template>
  <div>
    <div>
      <PoemForm
        v-model:title="title"
        v-model:slug="slug"
        v-model:description="description"
        v-model:content="content"
        :loading="loading"
        header="Edit Poem"
        @submit="updatePoem"
      />
    </div>
    <ClientOnly>
      <HydraCanvas :content="content" />
    </ClientOnly>
  </div>
</template>
