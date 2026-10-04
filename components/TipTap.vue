<script setup lang="ts">
import { useEditor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import { cn } from "@/lib/utils";

const props = defineProps({
  modelValue: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue"]);

const editor = useEditor({
  content: props.modelValue,
  extensions: [StarterKit],
  editorProps: {
    attributes: {
      // Same styles as shadCN TextArea minus "flex"
      class: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
      ),
    },
  },
  onUpdate: ({ editor }) => {
    const content = editor.getHTML();
    emit("update:modelValue", content);
  },
});

watchEffect(() => {
  if (props.modelValue !== editor?.value?.getHTML()) {
    editor.value?.commands.setContent(props.modelValue, { emitUpdate: false });
  }
});

// onMounted(() => {
//   console.log(editor.value?.getHTML());
//   console.log(editor.value?.getJSON());
//   console.log(editor.value?.getText());
// });

onBeforeUnmount(() => {
  editor?.value?.destroy();
});
</script>

<template>
  <div class="min-h-16 mb-2">
    <EditorContent :editor="editor" />
  </div>
</template>
