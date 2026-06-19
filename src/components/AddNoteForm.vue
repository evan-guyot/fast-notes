<script setup lang="ts">
import { ref, inject } from 'vue'
import type { Note } from '@/types/notes'
import { NOTE_COLORS } from '@/types/notes'
import { SETTINGS_KEY } from '@/composables/useSettings'

const { settings } = inject(SETTINGS_KEY)!

const emit = defineEmits<{
  add: [note: Omit<Note, 'id'>]
}>()

const text = ref<string>('')
const selectedColor = ref<string>(NOTE_COLORS[0])

function handleSubmit(): void {
  if (!text.value.trim()) return

  emit('add', {
    text: text.value.trim(),
    color: selectedColor.value,
  })

  text.value = ''
  selectedColor.value = NOTE_COLORS[0]
}
</script>

<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <div class="top-row">
      <textarea v-model="text" placeholder="Décrivez votre note..." rows="3" />

      <div class="color-picker">
        <button
          v-for="color in NOTE_COLORS"
          :key="color"
          type="button"
          class="color-swatch"
          :class="{ selected: selectedColor === color }"
          :style="{ backgroundColor: color }"
          @click="selectedColor = color"
        />
      </div>
    </div>

    <button type="submit" :style="{ backgroundColor: settings.primaryColor }">Ajouter</button>
  </form>
</template>

<style scoped>
.add-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 320px;
  margin: 0 auto 2rem;
}

.top-row {
  display: flex;
  gap: 0.75rem;
  align-items: stretch;
}

textarea {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: none;
  font-family: inherit;
}

.color-picker {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

/* pastilles */
.color-swatch {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition:
    transform 0.1s,
    border-color 0.15s;
}

.color-swatch.selected {
  border-color: #333;
  transform: scale(1.1);
}

button[type='submit'] {
  width: 100%;
  padding: 0.6rem 1rem;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
