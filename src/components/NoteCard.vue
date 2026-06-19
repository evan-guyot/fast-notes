<script setup lang="ts">
import type { Note } from '@/types/notes'

const props = defineProps<{
  note: Note
}>()

const emit = defineEmits<{
  delete: [id: string]
}>()

function handleDelete(): void {
  emit('delete', props.note.id)
}
</script>

<template>
  <div class="note" :style="{ backgroundColor: note.color }">
    <button class="delete-btn" @click="handleDelete">✕</button>
    <p>{{ note.text }}</p>
  </div>
</template>

<style scoped>
.note {
  position: relative;
  padding: 1rem;
  width: 180px;
  min-height: 120px;
  box-shadow: 3px 3px 8px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
}

.delete-btn {
  position: absolute;
  top: 0.4rem;
  right: 0.4rem;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  opacity: 0.4;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
}
</style>
