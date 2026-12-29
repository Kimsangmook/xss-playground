<script setup lang="ts">
import { onMounted, ref } from "vue";

const props = defineProps<{ noteId: string }>();
const note = ref<{ title: string; summary: string } | null>(null);

onMounted(async () => {
  const response = await fetch(`/api/notes/${encodeURIComponent(props.noteId)}`);
  note.value = await response.json();
});
</script>

<template>
  <article v-if="note" class="preview">
    <h2 :title="note.title">{{ note.title }}</h2>
    <div class="summary" v-html="note.summary"></div>
  </article>
</template>
