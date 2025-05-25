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
      <div>
        <label for="title">Title</label>
        <Input id="title" v-model="title" name="title" />
      </div>
      <div>
        <label for="slug">Slug</label>
        <Input id="slug" v-model="slug" name="slug" />
      </div>
      <div>
        <label for="description">Description</label>
        <Textarea id="description" v-model="description" name="description" />
      </div>
      <div>
        <label for="content">Content</label>
        <TipTap v-model="content" />
      </div>
      <Button type="submit" :disabled="loading">Save</Button>
    </form>
  </div>
</template>
