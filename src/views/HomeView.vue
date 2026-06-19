<script setup lang="ts">
import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import type { Note } from '@/types/notes'
import AddNoteForm from '@/components/AddNoteForm.vue'
import NoteCard from '@/components/NoteCard.vue'

const notes = ref<Note[]>([])

function addNote(partial: Omit<Note, 'id'>): void {
  const newNote: Note = {
    id: uuidv4(),
    ...partial,
  }
  notes.value.push(newNote)
}

function deleteNote(id: string): void {
  notes.value = notes.value.filter((note) => note.id !== id)
}
</script>

<template>
  <div class="board">
    <h1>Mes notes</h1>

    <AddNoteForm @add="addNote" />

    <template v-if="notes.length > 0">
      <p class="note-counter">{{ notes.length }} note(s)</p>

      <div class="notes-grid">
        <NoteCard v-for="note in notes" :key="note.id" :note="note" @delete="deleteNote" />
      </div>
    </template>

    <p v-else class="empty-state">Ajoutez votre première note !</p>
  </div>
</template>

<style scoped>
h1 {
  text-align: center;
}
.board {
  padding: 1rem;
}

.note-counter {
  text-align: center;
  color: #555;
}

.notes-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
}

.empty-state {
  text-align: center;
}
</style>
