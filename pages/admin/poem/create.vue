<script setup lang="ts">
import PoemForm from "@/components/forms/PoemForm.vue";

definePageMeta({
  layout: "admin",
});

const title = ref<string>("");
const slug = ref<string>("");
const description = ref<string>("");
const content = ref<string>("");
const loading = ref(false);

const supabase = useSupabaseClient();
const toast = useToast();

async function createPoem() {
  try {
    loading.value = true;

    const payload = {
      title: title.value,
      slug: slug.value,
      description: description.value,
      content: content.value,
    };
    const { error } = await supabase.from("poems").insert(payload);

    if (error) throw error;
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
    toast.success({ title: "Success", message: "Poem created." });
    navigateTo("/admin");
  }
}
</script>

<template>
  <div>
    <PoemForm
      v-model:title="title"
      v-model:slug="slug"
      v-model:description="description"
      v-model:content="content"
      header="New Poem"
      :loading="loading"
      @submit="createPoem"
    />
  </div>
</template>
