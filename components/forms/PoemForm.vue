<script setup lang="ts">
import TipTap from "@/components/TipTap.vue";
import { kebabCase } from "es-toolkit/string";

interface Props {
  loading: boolean;
  header: string;
}

const title = defineModel<string>("title");
const slug = defineModel<string>("slug");
const description = defineModel<string>("description");
const content = defineModel<string>("content");

defineProps<Props>();

const emit = defineEmits(["submit"]);

watch(title, (title) => {
  if (!title) return;
  slug.value = kebabCase(title);
});
</script>

<template>
  <div class="max-w-2xl p-8 -m-8 bg-black">
    <h1>{{ header }}</h1>
    <form class="mt-4" @submit.prevent="emit('submit')">
      <Input id="title" v-model="title" name="title" label="Title" />
      <Input id="slug" v-model="slug" name="slug" label="Slug" />
      <Textarea
        id="description"
        v-model="description"
        name="description"
        label="Description"
      />
      <div>
        <label for="content">Content</label>
        <TipTap v-model="content" />
      </div>
      <Button type="submit" :disabled="loading">Save</Button>
    </form>
  </div>
</template>
